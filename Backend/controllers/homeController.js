
const homePageData = {
    banners: [
        { id: 1, image: "/images/banner1.jpg", link: "/offers/fiber" },
        { id: 2, image: "/images/banner2.jpg", link: "/offers/prepaid" },
    ],
    quickLinks: [
        { id: 1, title: "Recharge", icon: "💳", link: "/recharge" },
        { id: 2, title: "My Plans", icon: "📋", link: "/my-plans" },
        { id: 3, title: "Offers", icon: "🎁", link: "/offers" },
    ],
    offers: [
        {
            id: 1,
            title: "JioFiber 399 Plan",
            description: "Unlimited data at 30 Mbps",
            price: 399,
            validity: "30 days",
        },
        {
            id: 2,
            title: "Prepaid 239 Plan",
            description: "1.5GB/day + Unlimited calls",
            price: 239,
            validity: "28 days",
        },
    ],
    support: {
        contactNumber: "1800-889-9999",
        email: "care@jio.com",
        helpCenter: "/support",
    },
};


const getHomePageData = (req, res) => {
    res.status(200).json({
        status: "success",
        data: homePageData,
    });
};

module.exports = { getHomePageData };
