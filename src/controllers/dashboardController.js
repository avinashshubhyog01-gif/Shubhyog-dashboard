import Booking from "../models/Booking.js";
import Venue from "../models/Venue.js";

/* =========================
   GET /dashboard/stats
========================= */
export const getDashboardStats = async (req, res) => {
  try {
    /* -------------------------------------------------
       COMPLETED BOOKINGS AGGREGATION (NO PAGINATION)
    ------------------------------------------------- */
    const completedAgg = await Booking.aggregate([
      {
        $match: {
          status: "Completed",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$amount" },
          guestCount: { $sum: "$guests" },
          totalBookings: { $sum: 1 },
        },
      },
    ]);

    const completedStats = completedAgg[0] || {
      totalRevenue: 0,
      guestCount: 0,
      totalBookings: 0,
    };

    /* -------------------------------------------------
       ACTIVE VENUES ONLY (SOFT DELETE SAFE)
    ------------------------------------------------- */
    const totalVenues = await Venue.countDocuments({
      isActive: true,
    });

    /* -------------------------------------------------
       FINAL RESPONSE
    ------------------------------------------------- */
    res.json({
      totalRevenue: completedStats.totalRevenue,
      totalVenues,
      totalBookings: completedStats.totalBookings,
      guestCount: completedStats.guestCount,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({
      message: "Failed to fetch dashboard stats",
    });
  }
};

/* =========================
   GET /dashboard/revenue
========================= */
const MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];

export const getRevenueStats = async (req, res) => {
  try {
    const year = Number(req.query.year) || new Date().getFullYear();

    const result = await Booking.aggregate([
      {
        $match: {
          status: "Completed",
          bookingDate: {
            $gte: new Date(`${year}-01-01T00:00:00.000Z`),
            $lt: new Date(`${year + 1}-01-01T00:00:00.000Z`),
          },
        },
      },
      {
        $group: {
          _id: {
            $month: {
              date: "$bookingDate",
              timezone: "Asia/Kolkata", // ✅ FIX
            },
          },
          revenue: {
            $sum: {
              $toDouble: "$amount", // ✅ FIX
            },
          },
        },
      },
    ]);

    const MONTHS = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec",
    ];

    const monthlyRevenue = MONTHS.map((month, index) => {
      const found = result.find(r => r._id === index + 1);
      return {
        month,
        revenue: found ? found.revenue : 0,
      };
    });

    res.json({
      year,
      data: monthlyRevenue,
    });
  } catch (err) {
    console.error("Revenue stats error:", err);
    res.status(500).json({
      message: "Failed to fetch revenue stats",
    });
  }
};
