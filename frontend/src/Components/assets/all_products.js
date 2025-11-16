import p1_img from "../assets/img/outfit1.png";
import p2_img from "../assets/img/outfit2.png";
import p3_img from "../assets/img/outfit3.png";
import p4_img from "../assets/img/outfit4.png";
import p5_img from "../assets/img/outfit5.png";
import p6_img from "../assets/img/outfit6.png";
import p7_img from "../assets/img/outfit7.png";
import p8_img from "../assets/img/baby bed 1.png";
import p9_img from "../assets/img/baby bed 2.png";
import p10_img from "../assets/img/baby cradle 1.png";
import p11_img from "../assets/img/baby cradle 2.png";
import p12_img from "../assets/img/baby toy 1.png";
import p13_img from "../assets/img/baby toy 2.png";
import p14_img from "../assets/img/baby toy 3.png";
import p15_img from "../assets/img/baby toy 4.png";
import p16_img from "../assets/img/baby walker 1.png";
import p17_img from "../assets/img/baby walker 2.png";
import p18_img from "../assets/img/baby wipes 1.png";
import p19_img from "../assets/img/baby wipes 2.png";
import p20_img from "../assets/img/baby wipes 3.png";
import p21_img from './img/mom product 1.png'
import p22_img from './img/mom product 2.png'
import p23_img from './img/mom product 3.png'
import p24_img from './img/baby carrier.png'
import p25_img from './img/gift basket.png'
import p26_img from './img/gift basket 2.png'
import p27_img from './img/popular 4.png'


let all_product=[
    {
        id:1,
        name:"Mommy Club Baby Boys & Baby Girls Casual Top and Track Pants (Multicolor) combo set 3",
        category:"clothes",
        image:p1_img,
        new_price:329,
        old_price:799,
    },
    {
        id:2,
        name:"kiddeo baby boys and baby girls bodysuit (03)(pack of 5)",
        category:"clothes",
        image:p2_img,
        new_price:449,
        old_price:1299,

    },
    {
        id:3,
        name:"minicult Set of Cotton Unisex Front Open T-Shirt with snap Buttons Pack 5 jhabla",
        category:"clothes",
        image:p3_img,
        new_price:599,
        old_price:1299,

    },
    {
        id:4,
        name:"Toddylon New Born Baby Clothes Jhabla Set With Non Padded Single Layer Nappies | Baby Dress | Infants clothes | Shirt | Nappy | Cotton | Casual | Gift Combo (0-6 Months)",
        category:"clothes",
        image:p4_img,
        new_price:540,
        old_price:1199,

    },
    {
        id:5,
        name:"Toddylon Baby Mitten & Booties Set Printed Gloves and Socks Combo (0-6 Months) (Multicolor, Pack of 6)",
        category:"clothes",
        image:p5_img,
        new_price:269,
        old_price:649,

    },
    {
        id:6,
        name:"BabyGo Baby Romper 100% Cotton Rompers for New Born Baby|Sleepsuits for Baby Boys & Girls |Onesies| Infant Clothing| 0-3M| 3-6M| 6-9M| Pack of 2)",
        category:"clothes",
        image:p6_img,
        new_price:359,
        old_price:999,

    },
    {
        id:7,
        name:"Hopscotch Girls Cotton And Polyester Floral Print Onesie and Shorts Set with Headband in Pink Color",
        category:"clothes",
        image:p7_img,
        new_price:661,
        old_price:999,

    },
    {
        id:8,
        name:"LuvLap 3 in 1 Baby Bed, Sleeping Bag & Carry Nest, Cotton Baby Bedding for New Born & Infant, Portable Bassinet, for Baby Carrying & co Sleeping, Unisex Baby Sleeping Bed, 0M+ (Pink Butterfly print)",
        category:"others",
        image:p8_img,
        new_price:543,
        old_price:679,

    },
    {
        id:9,
        name:"Infantbond Designer Mattress with Net | Baby Sleeping Bag | Carry Bed (0-6 Months) (Star & Moon Pink)",
        category:"others",
        image:p9_img,
        new_price:809,
        old_price:1199,

    },
    {
        id:10,
        name:"Supples Baby Cradle with Swing and Mosquito Net, Four Wheels with Brake, Strap Lock for Swing and Storage, Sturdy and Safe for 0-8 Months (Blue)",
        category:"others",
        image:p10_img,
        new_price:2395,
        old_price:5999,

    },
    {
        id:11,
        name:"R for Rabbit Lullabies Baby Cradle Automatic Swing with 3 Point Safety Harness, Remote Control, Mosquito Net, Soothing Musical & Extra Cushion for Baby Age 0-2 Years, 6 Months Warranty (Cream)",
        category:"others",
        image:p11_img,
        new_price:8546,
        old_price:10998,

    },
    {
        id:12,
        name:"Cable World Infant Colourful Plastic Non Toxic Set Of 7 Attractive Rattles And Teathers For New Borns, Baby,Kid (Multi Color)",
        category:"fun",
        image:p12_img,
        new_price:171,
        old_price:999,

    },
    {
        id:13,
        name:"Amitasha 3 Pcs Jumping Rabbit Bird & Penguin Wind Up Key Operated Crawling Walking Toy for Kids (Multicolored)",
        category:"fun",
        image:p13_img,
        new_price:331,
        old_price:999,

    },
    {
        id:14,
        name:"WireScorts Baby and Toddler Plastic First Block Shape, Sorter, Colors, ABCD Shape, Toys for 1 Year Old Kids",
        category:"fun",
        image:p14_img,
        new_price:242,
        old_price:799,

    },
    {
        id:15,
        name:"Webby Plush Standing Giraffe Soft Toys for Kids 30 CM (Yellow)",
        category:"fun",
        image:p15_img,
        new_price:299,
        old_price:399,

    },
    {
        id:16,
        name:"Mee Mee 2-in-1 Baby Walker & Rocker with Parental Push Handle, Anti Fall, Anti Skid Mechanism, 3 Level Height Adjustable with Light, Musical Toys, 360° Rotating Wheels 6-18 Months, Upto 15 Kg (Grey)",
        category:"others",
        image:p16_img,
        new_price:2798,
        old_price:3999,

    },
    {
        id:17,
        name:"StarAndDaisy 360° Baby Walker 6-24 Months / 7 Level Height Adjustment Walker for Kids Boy and Girl with Intergrated RGB Lights, Switchable Food & Musical Toy Tray/Premium Baby Activity Walker",
        category:"others",
        image:p17_img,
        new_price:2249,
        old_price:4199,

    },
    {
        id:18,
        name:"Johnson's Baby Wet Wipes | Alcohol & Soap Free | Prevents Rashes & Redness | 216 Wipes",
        category:"care",
        image:p18_img,
        new_price:396,
        old_price:790,

    },
    {
        id:19,
        name:"Himalaya Gentle Baby Wipes | 100% Biodegradable Plant-based fabric | Indian Lotus & Aloe Vera | Skin Friendly pH| Extra Soft | 72 Wipes X Pack of 2",
        category:"care",
        image:p19_img,
        new_price:209,
        old_price:318,

    },
    {
        id:20,
        name:"Bumtum Baby Gentle 99% Pure Water Soft Moisturizing Wet Wipes With Lid | Aloe Vera & Chamomile Extracts | Paraben & Sulfate Free (Pack of 3, 72 Pcs. Per Pack)",
        category:"care",
        image:p20_img,
        new_price:188,
        old_price:597,

    },
    {
    id:21,
        name:"The Moms Co. Everything for Baby with Suitcase Gift Box and 7 Skin and Hair Care New born Baby Gifts|Baby gift set for new born | Baby shower gift | New born baby gifts",
        image:p21_img,
        category:"care",
        new_price:1798,
        old_price:2399,
    },
    {
        id:22,
        name:"VISMIINTREND Mini Diaper Bag | Baby Bags | Sling | Tote | Convertible | Backpack | Stylish | Travel | Cloth | Mother Handbag | Shower | Hospital | Gifts | Mom to Be | Newborn-One Size",
        image:p22_img,
        category:"others",
        new_price:1299,
        old_price:2999,
    },
    {
        id:23,
        name:"MOM CARE Muslin Cotton Face Towels for Newborn Baby Extra Soft Hankies Reusable Napkins for Infants Toddlers (pack of 5) White",
        image:p23_img,
        category:"others",
        new_price:473,
        old_price:1500,
    },
    {
        id:24,
        name:"Chinmay Kids Adjustable Hands-Free 4-in-1 Baby Carrier Cum Kangaroo Bag/Sling Bag with Comfortable Head Support & Buckle Straps for 0-18 Months Baby (Blue)",
        category:"others",
        image:p24_img,
        new_price:508,
        old_price:823,
    },
    {
        id:25,
        name:"Himalaya Baby Gift Basket ( Pack of 9 )",
        category:"care",
        image:p25_img,
        new_price:748,
        old_price:1280,
    },
    {
        id:26,
        name:"Himalaya Baby Gift Basket ( Pack of 7 )",
        category:"care",
        image:p26_img,
        new_price:474,
        old_price:1199,
    },
    {
        id:27,
        name:"R for Rabbit Safari Silicone Bib for Baby Food Feeding BPA Free, Baby Apron Adjustable Straps, Built-in Food Pocket Mess Free, Waterproof, Washable & Reusable Ideal for Babies 6 to 36 Months (Peach)",
        category:"others",
        image:p27_img,
        new_price:290,
        old_price:396,
    },
];
export default all_product;




