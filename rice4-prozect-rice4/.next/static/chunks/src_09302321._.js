(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/lib/data/home.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"brand\":{\"name\":\"              Bhawani Shankar Rice Traders\",\"logoUrl\":\"/uploads/1765685095335_Preview_art_Monk_base.webp\",\"footerDescription\":\"Bhawani Shankar Rice is committed to providing premium quality rice, carefully selected and processed to ensure purity, taste, and nutrition for your family. Experience the tradition of excellence with every meal.\"},\"hero\":{\"headline\":\"From Our Farms to Your Table\",\"subheadline\":\"Bhawani Shankar Rice: Delivering pure, fresh, and trusted quality rice, sourced directly from the heart of India's farmlands.\",\"imageUrl\":\"https://images.unsplash.com/photo-1604384041761-71d680147eb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyaWNlJTIwcGFkZHl8ZW58MHx8fHwxNzYwNzUxOTU4fDA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"rice paddy\"},\"seo\":{\"title\":\"Bhawani Shankar Rice: Pure, Fresh Quality from Indian Farms\",\"description\":\"Bhawani Shankar Rice offers pure, fresh, and trusted quality rice, directly sourced from India's fertile farmlands. Experience purity in every grain, from our farms to your table.\",\"keywords\":\"Bhawani Shankar Rice, pure rice, fresh rice, quality rice, Indian rice, farm-fresh rice, trusted rice, premium rice\"}}"));}}),
"[project]/src/lib/home.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getHomeContent": (()=>getHomeContent),
    "saveHomeContent": (()=>saveHomeContent)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$home$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/home.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getHomeContent() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/home`);
        if (!response.ok) {
            console.error("API fetch failed, falling back to local import.");
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$home$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching home content from API, falling back to local import:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$home$2e$json__$28$json$29$__["default"];
    }
}
async function saveHomeContent(content) {
    await fetch('/api/home', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/social-links.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("[{\"id\":\"social-1\",\"name\":\"Facebook\",\"url\":\"https://facebook.com\",\"icon\":\"Facebook\"},{\"id\":\"social-2\",\"name\":\"X\",\"url\":\"https://x.com\",\"icon\":\"X\"},{\"id\":\"social-3\",\"name\":\"Instagram\",\"url\":\"https://instagram.com\",\"icon\":\"Instagram\"},{\"id\":\"social-4\",\"name\":\"LinkedIn\",\"url\":\"https://linkedin.com\",\"icon\":\"Linkedin\"}]"));}}),
"[project]/src/lib/social-links.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deleteSocialLink": (()=>deleteSocialLink),
    "getSocialLinks": (()=>getSocialLinks),
    "saveSocialLink": (()=>saveSocialLink)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$social$2d$links$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/social-links.json (json)");
;
async function getSocialLinks() {
    try {
        const baseUrl = ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : '';
        const response = await fetch(`${baseUrl}/api/social-links`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$social$2d$links$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching social links, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$social$2d$links$2e$json__$28$json$29$__["default"];
    }
}
async function saveAllSocialLinks(links) {
    await fetch('/api/social-links', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(links)
    });
}
async function saveSocialLink(link) {
    const allLinks = await getSocialLinks();
    const index = allLinks.findIndex((l)=>l.id === link.id);
    if (index !== -1) {
        allLinks[index] = link;
    } else {
        allLinks.push(link);
    }
    await saveAllSocialLinks(allLinks);
}
async function deleteSocialLink(linkId) {
    const allLinks = await getSocialLinks();
    const updatedLinks = allLinks.filter((l)=>l.id !== linkId);
    await saveAllSocialLinks(updatedLinks);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/terms.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Terms and Conditions\",\"content\":\"Welcome to our website. If you continue to browse and use this website, you are agreeing to comply with and be bound by the following terms and conditions of use, which together with our privacy policy govern our relationship with you in relation to this website. If you disagree with any part of these terms and conditions, please do not use our website.\\\\n\\\\nThe term 'us' or 'we' refers to the owner of the website. The term 'you' refers to the user or viewer of our website.\\\\n\\\\nThe use of this website is subject to the following terms of use:\\\\n\\\\n- The content of the pages of this website is for your general information and use only. It is subject to change without notice.\\\\n- This website uses cookies to monitor browsing preferences. If you do allow cookies to be used, personal information may be stored by us for use by third parties.\\\\n- Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website for any particular purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.\\\\n- Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services or information available through this website meet your specific requirements.\\\\n- This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance and graphics. Reproduction is prohibited other than in accordance with the copyright notice, which forms part of these terms and conditions.\\\\n- All trademarks reproduced in this website, which are not the property of, or licensed to the operator, are acknowledged on the website.\\\\n- Unauthorised use of this website may give rise to a claim for damages and/or be a criminal offence.\\\\n- From time to time, this website may also include links to other websites. These links are provided for your convenience to provide further information. They do not signify that we endorse the website(s). We have no responsibility for the content of the linked website(s).\\\\n- Your use of this website and any dispute arising out of such use of the website is subject to the laws of India.\"}"));}}),
"[project]/src/lib/terms.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getTermsContent": (()=>getTermsContent),
    "saveTermsContent": (()=>saveTermsContent)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$terms$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/terms.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getTermsContent() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/terms`);
        if (!response.ok) {
            console.error("API fetch failed, falling back to local import.");
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$terms$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching terms content from API, falling back to local import:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$terms$2e$json__$28$json$29$__["default"];
    }
}
async function saveTermsContent(content) {
    await fetch('/api/terms', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/about.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"main\":{\"title\":\"A Legacy of Quality Rice\",\"paragraph1\":\"Bhawani Shankar Rice  Traders is a trusted rice trading and distribution company rooted in the rich agricultural heritage of India. We are dedicated to providing high-quality rice varieties, including Basmati, Sona Masoori, and Parboiled rice.\",\"paragraph2\":\"Our strength lies in sourcing directly from a network of dedicated farmers, ensuring that every grain is 100% pure and fresh. We deliver this quality to wholesalers, retailers, and households, building relationships based on trust and excellence.\",\"imageUrl\":\"https://images.unsplash.com/photo-1686820740687-426a7b9b2043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyaWNlJTIwc2Fja3N8ZW58MHx8fHwxNzYwNzcwNzkzfDA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"rice sacks\"},\"services\":{\"title\":\"Our Services\",\"items\":[{\"id\":\"service-1\",\"icon\":\"Truck\",\"title\":\"Bulk Rice Supply\",\"description\":\"Reliable supply to wholesalers, retailers, and hotels with consistent quality.\"},{\"id\":\"service-2\",\"icon\":\"Package\",\"title\":\"Custom Packaging\",\"description\":\"Packaging and branding services for custom orders to meet your market needs.\"},{\"id\":\"service-3\",\"icon\":\"Globe\",\"title\":\"Nationwide Delivery\",\"description\":\"Efficient local and national delivery network ensuring timely supply.\"},{\"id\":\"service-4\",\"icon\":\"Award\",\"title\":\"Export Quality\",\"description\":\"Premium, export-quality rice for our international clients across the globe.\"}]},\"seo\":{\"title\":\"Bhawani Shankar Rice Traders: Premium Indian Rice & Exporter\",\"description\":\"Bhawani Shankar Rice Traders provides high-quality Indian Basmati, Sona Masoori & Parboiled rice. Sourced directly from farmers, we supply pure, fresh rice to wholesalers, retailers & for export.\",\"keywords\":\"Bhawani Shankar Rice Traders, Indian rice, Basmati rice, Sona Masoori rice, Parboiled rice, premium rice, bulk rice supply, rice wholesalers, rice exporters, custom packaging, nationwide delivery\"}}"));}}),
"[project]/src/lib/about.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getAboutContent": (()=>getAboutContent),
    "saveAboutContent": (()=>saveAboutContent)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$about$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/about.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getAboutContent() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/about`);
        if (!response.ok) {
            console.error("API fetch failed, falling back to local import.");
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$about$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching about content from API, falling back to local import:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$about$2e$json__$28$json$29$__["default"];
    }
}
async function saveAboutContent(content) {
    await fetch('/api/about', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/ai-dummy.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "generateContent": (()=>generateContent),
    "generateProductDetails": (()=>generateProductDetails),
    "generateSeo": (()=>generateSeo)
});
const generateContent = async (...args)=>null;
const generateSeo = async (...args)=>null;
const generateProductDetails = async (...args)=>null;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/products.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("[{\"name\":\"parboiled IR-36\",\"description\":\"Experience the consistent quality of Parboiled IR-36 rice, a robust medium-grain variety celebrated for its firm texture and excellent cooking properties. Undergoing a meticulous parboiling process, this rice retains more of its natural nutrients while ensuring a non-sticky, fluffy result after cooking. IR-36 parboiled rice is a highly favored choice in the global market, particularly for institutional catering, restaurant use, and households demanding a reliable, versatile grain that stands up well to various culinary applications. Its pale yellow hue and distinct aroma make it a staple in diverse cuisines worldwide.\",\"imageId\":\"parboiled-ir-36-rice\",\"imageUrl\":\"/uploads/1760776584027_IMG-20251015-WA0003.jpg\",\"specifications\":[{\"key\":\"Grain Type\",\"value\":\"Medium Grain\"},{\"key\":\"Average Grain Length\",\"value\":\"5.5 - 6.5 mm\"},{\"key\":\"Broken Grains\",\"value\":\"Max 5%\"},{\"key\":\"Moisture Content\",\"value\":\"Max 14%\"},{\"key\":\"Admixture\",\"value\":\"Max 1%\"},{\"key\":\"Milling Degree\",\"value\":\"Well Milled\"},{\"key\":\"Color\",\"value\":\"Pale Yellow\"},{\"key\":\"Paddy Grains\",\"value\":\"Max 0.5%\"},{\"key\":\"Foreign Matter\",\"value\":\"Max 0.1%\"}],\"varieties\":[\"IR-36 Parboiled\",\"Medium Grain Parboiled\"],\"certifications\":[\"ISO 22000\",\"HACCP\",\"Halal\",\"Kosher\",\"FSSAI (India Specific)\",\"GlobalGAP (for farming practices)\"],\"seoTitle\":\"Premium Parboiled IR-36 Rice - Bulk Exporter & Supplier\",\"seoDescription\":\"Discover high-quality Parboiled IR-36 rice, known for its firm texture and non-sticky grains. Ideal for bulk purchases, our IR-36 rice meets international standards for purity, taste, and consistency. Perfect for wholesale and institutional needs.\",\"seoKeywords\":\"Parboiled IR-36 rice, IR-36 rice, medium grain parboiled rice, non-sticky rice, bulk rice supplier, rice exporter, institutional rice, IR-36 specifications, parboiled rice benefits, global rice trade, wholesale rice\",\"id\":\"prod-1\"},{\"name\":\"Broken 100% Raw Rice\",\"description\":\"Our Broken 100% Raw Rice offers a versatile and economical solution for a wide range of culinary and industrial applications. Sourced from premium quality raw rice, these broken grains retain the nutritional value and natural flavor of whole rice. Ideal for use in livestock feed, brewing, baby food, rice flour production, or traditional dishes where a finer texture is desired, our 100% Broken Raw Rice is carefully processed to ensure consistent quality and purity. It's a sustainable choice, reducing food waste and providing excellent value without compromising on essential rice characteristics. Perfect for large-scale operations and consumer markets looking for an efficient and nutritious rice product.\",\"imageId\":\"broken-100-raw-rice\",\"imageUrl\":\"/uploads/1764589541644_WhatsApp Image 2025-12-01 at 5.10.54 PM.jpeg\",\"specifications\":[{\"key\":\"Broken Ratio\",\"value\":\"100%\"},{\"key\":\"Moisture Content\",\"value\":\"14% Max\"},{\"key\":\"Foreign Matter\",\"value\":\"0.5% Max\"},{\"key\":\"Paddy Grains\",\"value\":\"5 grains/kg Max\"},{\"key\":\"Yellow Grains\",\"value\":\"0.5% Max\"},{\"key\":\"Chalky Grains\",\"value\":\"1.0% Max\"}],\"varieties\":[\"Long Grain Broken Rice\",\"Medium Grain Broken Rice\",\"Short Grain Broken Rice\",\"Japonica Broken Rice\",\"Indica Broken Rice\"],\"certifications\":[\"ISO 22000\",\"HACCP\",\"Halal\",\"Kosher\",\"GMP\"],\"seoTitle\":\"Premium 100% Broken Raw Rice - Versatile & Economical Grains\",\"seoDescription\":\"Discover high-quality 100% Broken Raw Rice for feed, brewing, and culinary uses. Sustainably sourced, economical, and nutrient-rich. Bulk & wholesale options available.\",\"seoKeywords\":\"broken raw rice, 100% broken rice, rice for feed, brewing rice, rice flour ingredient, economical rice, bulk broken rice, wholesale broken rice, rice for industrial use, paddy broken rice\",\"id\":\"prod-2\"},{\"name\":\"parboiled IR-64\",\"description\":\"Experience the consistent quality and versatility of Parboiled IR-64 Rice. A popular medium-grain indica rice, IR-64 is put through a parboiling process where it is steeped, steamed, and dried while still in its husk. This method gelatinizes the starch, fortifies the grain, and results in a firm, separate, and non-sticky texture when cooked. Parboiled IR-64 is celebrated for its excellent cooking attributes, improved nutritional profile, and extended shelf life. It retains more vitamins and minerals compared to white rice and is highly resistant to breaking during milling and cooking. Ideal for a wide range of global cuisines, including pilafs, biryanis, and side dishes where individual grain separation is desired, offering a reliable and economical choice for households and foodservice alike.\",\"imageId\":\"parboiled-ir-64-rice\",\"imageUrl\":\"/uploads/1764589703283_WhatsApp Image 2025-12-01 at 5.17.13 PM.jpeg\",\"specifications\":[{\"key\":\"Grain Type\",\"value\":\"Medium Grain\"},{\"key\":\"Grain Length\",\"value\":\"Approx. 5.8 - 6.4 mm\"},{\"key\":\"Purity\",\"value\":\"99% Min\"},{\"key\":\"Moisture Content\",\"value\":\"14% Max\"},{\"key\":\"Broken Grains\",\"value\":\"5% Max\"},{\"key\":\"Damaged/Discolored Grains\",\"value\":\"1% Max\"},{\"key\":\"Chalky Grains\",\"value\":\"1% Max\"},{\"key\":\"Foreign Matter\",\"value\":\"0.1% Max\"},{\"key\":\"Milling Degree\",\"value\":\"Well Milled\"},{\"key\":\"Crop Year\",\"value\":\"Current Season\"}],\"varieties\":[\"IR-64 Sella Parboiled\",\"IR-64 Steamed Parboiled\"],\"certifications\":[\"ISO 22000\",\"HACCP\",\"FSSAI (India Specific)\",\"Halal\",\"Kosher\"],\"seoTitle\":\"Premium Parboiled IR-64 Rice | Medium Grain | Bulk Supplier\",\"seoDescription\":\"Discover high-quality Parboiled IR-64 Rice, known for its firm, separate grains, and robust cooking performance. Ideal for global culinary needs, sourced from leading mills with excellent specifications.\",\"seoKeywords\":\"Parboiled IR-64 rice, IR-64 Sella rice, medium grain parboiled rice, Indian parboiled rice, IR-64 specifications, bulk rice supplier, wholesale IR-64, non-sticky rice, export quality rice, FSSAI certified rice\",\"id\":\"prod-3\"},{\"name\":\"Puja Masuri Rice\",\"description\":\"Puja Masuri Rice, often recognized as Sona Masuri, is a premium medium-grain aromatic rice highly favored in South Indian cuisine. Cultivated primarily in the fertile regions of Andhra Pradesh, Telangana, and Karnataka, this rice variety is celebrated for its lightweight, fluffy texture when cooked, and its subtly sweet, earthy aroma. It is low in starch, making it an excellent choice for daily meals, pilafs, biryanis, and traditional dishes like idli and dosa. Our Puja Masuri Rice undergoes stringent quality checks to ensure consistent grain size, purity, and optimal moisture content, promising a delightful culinary experience with every serving. It's a healthy and delicious staple that embodies the rich agricultural heritage of India.\",\"imageId\":\"puja-masuri-rice\",\"imageUrl\":\"/uploads/1764590112838_WhatsApp Image 2025-12-01 at 5.24.27 PM.jpeg\",\"specifications\":[{\"key\":\"Grain Type\",\"value\":\"Medium Grain\"},{\"key\":\"Grain Length\",\"value\":\"5.0 - 5.2 mm\"},{\"key\":\"Moisture Content\",\"value\":\"Max 14%\"},{\"key\":\"Purity\",\"value\":\"Min 99%\"},{\"key\":\"Broken Grains\",\"value\":\"Max 2%\"},{\"key\":\"Damage/Discoloration\",\"value\":\"Max 0.5%\"},{\"key\":\"Foreign Matter\",\"value\":\"Max 0.1%\"},{\"key\":\"Milling Degree\",\"value\":\"Well Milled / Double Polished\"},{\"key\":\"Texture\",\"value\":\"Non-sticky, fluffy upon cooking\"}],\"varieties\":[\"Sona Masuri\",\"HMT Sona\",\"BPT 5204\"],\"certifications\":[\"ISO 22000\",\"HACCP\",\"FSSAI (India)\",\"Halal\",\"Kosher\"],\"seoTitle\":\"Premium Puja Masuri Rice | Aromatic Medium Grain for Authentic Cuisine\",\"seoDescription\":\"Discover high-quality Puja Masuri Rice, a medium-grain aromatic rice perfect for South Indian dishes. Known for its light texture and distinct flavor. Bulk export available.\",\"seoKeywords\":\"Puja Masuri rice, Sona Masuri rice, medium grain rice, aromatic rice, Indian rice, BPT 5204, rice exporter, bulk rice, South Indian cuisine, low starch rice, premium rice\",\"id\":\"prod-4\"},{\"name\":\"NO Polished Aruaa Rice\",\"description\":\"Discover the wholesome goodness of NO Polished Aruaa Rice, a naturally unpolished grain that retains its essential nutrients, fiber, and distinct earthy flavor. Unlike conventional polished rice, Aruaa Rice in its unpolished form offers a richer nutritional profile, making it an excellent choice for health-conscious consumers and culinary enthusiasts seeking authentic taste and benefits. Ideal for daily meals, pilafs, and a variety of healthy recipes, this rice delivers a satisfying texture and a robust flavor that elevates any dish. Our NO Polished Aruaa Rice is carefully sourced and processed to ensure premium quality, purity, and freshness, bringing nature's best directly to your table.\",\"imageId\":\"no-polished-aruaa-rice\",\"imageUrl\":\"/uploads/1764590302445_WhatsApp Image 2025-12-01 at 5.27.00 PM.jpeg\",\"specifications\":[{\"key\":\"Grain Length\",\"value\":\"5.5 - 6.5 mm (Medium Grain)\"},{\"key\":\"Purity\",\"value\":\"99% Min\"},{\"key\":\"Moisture Content\",\"value\":\"14% Max\"},{\"key\":\"Broken Grains\",\"value\":\"5% Max\"},{\"key\":\"Damaged/Discolored Grains\",\"value\":\"1% Max\"},{\"key\":\"Foreign Matter\",\"value\":\"0.5% Max\"},{\"key\":\"Polishing Level\",\"value\":\"Nil (Unpolished)\"}],\"varieties\":[\"Aruaa (Unpolished)\",\"Brown Rice Medium Grain\",\"Hand-Pounded Aruaa Rice\",\"Local Unpolished Varieties\"],\"certifications\":[\"ISO 22000\",\"HACCP Certified\",\"Organic Certified (Optional)\",\"Gluten-Free Certified\",\"Non-GMO Verified\"],\"seoTitle\":\"NO Polished Aruaa Rice | Wholesome, Nutritious & High Fiber\",\"seoDescription\":\"Experience the natural goodness of NO Polished Aruaa Rice. Rich in fiber and essential nutrients, this unpolished grain is perfect for healthy, flavorful meals. Buy premium Aruaa brown rice today.\",\"seoKeywords\":\"NO Polished Aruaa Rice, unpolished rice, Aruaa brown rice, healthy rice, high fiber rice, nutritious rice, whole grain rice, buy Aruaa rice, organic Aruaa rice, natural rice, medium grain unpolished rice\",\"id\":\"prod-5\"}]"));}}),
"[project]/src/lib/products.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deleteProduct": (()=>deleteProduct),
    "getProducts": (()=>getProducts),
    "saveProduct": (()=>saveProduct)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$products$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/products.json (json)");
;
async function getProducts() {
    try {
        const baseUrl = ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : '';
        const response = await fetch(`${baseUrl}/api/products`);
        if (!response.ok) {
            console.error("API fetch failed, falling back to local import.");
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$products$2e$json__$28$json$29$__["default"];
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching products from API, falling back to local import:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$products$2e$json__$28$json$29$__["default"];
    }
}
async function saveProduct(product) {
    // This is a simplified example. A real implementation would need a full list.
    // For now, we'll just log it. The admin panel needs a more robust API.
    console.log("Simulating saving product:", product);
    // In a real scenario, you'd fetch all products, find and update one, and save the whole file.
    // This is complex and best handled by a proper backend or a more sophisticated API structure.
    const allProducts = await getProducts();
    const index = allProducts.findIndex((p)=>p.id === product.id);
    if (index !== -1) {
        allProducts[index] = product;
    } else {
        allProducts.push(product);
    }
    await fetch('/api/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(allProducts)
    });
}
async function deleteProduct(productId) {
    const allProducts = await getProducts();
    const updatedProducts = allProducts.filter((p)=>p.id !== productId);
    await fetch('/api/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedProducts)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/products-section.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Our Premium Rice Selection\",\"description\":\"We offer a diverse range of high-quality rice to meet the needs of every customer, from households to large-scale businesses.\"}"));}}),
"[project]/src/lib/products-section.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getProductsSection": (()=>getProductsSection),
    "saveProductsSection": (()=>saveProductsSection)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$products$2d$section$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/products-section.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getProductsSection() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/products-section`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$products$2d$section$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching products section content, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$products$2d$section$2e$json__$28$json$29$__["default"];
    }
}
async function saveProductsSection(content) {
    await fetch('/api/products-section', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/gallery.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Gallery Updated\",\"description\":\"A glimpse into our process, our products, and the people who make it all happen.\",\"galleryImages\":[{\"id\":\"gallery-1\",\"description\":\"Farmer walking through a golden rice field during sunset\",\"imageHint\":\"farmer sunset\",\"imageUrl\":\"/uploads/1760780229820_IMG-20251015-WA0002.jpg\"},{\"id\":\"gallery-2\",\"description\":\"Hands holding a handful of freshly harvested rice grains\",\"imageHint\":\"hands rice\",\"imageUrl\":\"/uploads/1764590397480_WhatsApp Image 2025-12-01 at 5.17.13 PM.jpeg\"},{\"id\":\"gallery-3\",\"description\":\"Modern rice milling and processing machinery\",\"imageUrl\":\"https://images.unsplash.com/photo-1684867934409-01bc36b579bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxyaWNlJTIwbWlsbHxlbnwwfHx8fDE3NjA3NzA3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"rice mill\"},{\"id\":\"gallery-5\",\"description\":\"A steaming bowl of cooked white rice\",\"imageHint\":\"cooked rice\",\"imageUrl\":\"/uploads/1760780317778_IMG-20251015-WA0001.jpg\"},{\"id\":\"gallery-6\",\"description\":\"Sunlight filtering through rice stalks in a field\",\"imageUrl\":\"https://images.unsplash.com/photo-1651981350249-6173caeeb660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8cmljZSUyMGZpZWxkfGVufDB8fHx8MTc2MDc3MDc5M3ww&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"rice field\"},{\"id\":\"gallery-7\",\"description\":\"A truck being loaded with rice sacks for distribution\",\"imageUrl\":\"https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx0cnVjayUyMGxvZ2lzdGljc3xlbnwwfHx8fDE3NjA3NjA5NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080\",\"imageHint\":\"truck logistics\"},{\"id\":\"gallery-8\",\"description\":\"Close-up of a burlap sack with a custom brand label\",\"imageUrl\":\"https://images.unsplash.com/photo-1705147289789-6df2593f1b1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxyaWNlJTIwYnJhbmRpbmd8ZW58MHx8fHwxNzYwNzcwNzkzfDA&ixlibrb-4.1.0&q=80&w=1080\",\"imageHint\":\"rice branding\"},{\"id\":\"gallery-1760780347656\",\"description\":\"eeee\",\"imageHint\":\"ddddd\",\"imageUrl\":\"/uploads/1760780376538_IMG-20250922-WA0011.jpg\"},{\"id\":\"gallery-1765820459262\",\"description\":\"ywewewewewwewew\",\"imageHint\":\"eererere\",\"imageUrl\":\"/uploads/1765820514058_Screenshot 2025-12-15 231119.png\"}]}"));}}),
"[project]/src/lib/gallery.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deleteGalleryImage": (()=>deleteGalleryImage),
    "getGalleryContent": (()=>getGalleryContent),
    "saveGalleryContent": (()=>saveGalleryContent)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$gallery$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/gallery.json (json)");
;
async function getGalleryContent() {
    try {
        const baseUrl = ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : '';
        const response = await fetch(`${baseUrl}/api/gallery`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$gallery$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching gallery content, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$gallery$2e$json__$28$json$29$__["default"];
    }
}
async function saveGalleryContent(content) {
    await fetch('/api/gallery', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
async function deleteGalleryImage(imageId) {
    const content = await getGalleryContent();
    const updatedContent = {
        ...content,
        galleryImages: content.galleryImages.filter((img)=>img.id !== imageId)
    };
    await saveGalleryContent(updatedContent);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/testimonials.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("[{\"id\":\"testimonial-1\",\"name\":\"Priya Sharma\",\"title\":\"Owner, Spice Route\",\"quote\":\"\\\"Bhawani Shankar Rice consistently delivers the premium quality rice essential for Spice Route's diverse culinary creations. Their commitment to excellence and reliable service makes them an invaluable partner.\\\" - Priya Sharma, Owner, Spice Route\",\"rating\":5,\"authorImageUrl\":\"/uploads/1760781291697_IMG-20250929-WA0004.jpg\"},{\"id\":\"testimonial-2\",\"name\":\"Rajesh Kumar\",\"title\":\"god qullit\",\"quote\":\"Discover why industry expert Rajesh Kumar, with his discerning eye for quality, consistently chooses Bhawani Shankar Rice. His powerful testimonial reflects our unwavering commitment to excellence and customer satisfaction.\",\"rating\":5,\"authorImageUrl\":\"https://picsum.photos/seed/rajesh/100/100\"},{\"id\":\"testimonial-3\",\"name\":\"Anita Desai\",\"title\":\"Proprietor, Fresh Mart\",\"quote\":\"\\\"Bhawani Shankar Rice has consistently delivered exceptional quality and unmatched reliability. Their dedication to freshness and timely service is truly commendable, making them an indispensable partner for Fresh Mart.\\\" - Anita Desai, Proprietor, Fresh Mart\",\"rating\":5,\"authorImageUrl\":\"https://picsum.photos/seed/anita/100/100\"}]"));}}),
"[project]/src/lib/testimonials.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deleteTestimonial": (()=>deleteTestimonial),
    "getTestimonials": (()=>getTestimonials),
    "saveTestimonial": (()=>saveTestimonial)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$testimonials$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/testimonials.json (json)");
;
async function getTestimonials() {
    try {
        const baseUrl = ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : '';
        const response = await fetch(`${baseUrl}/api/testimonials`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$testimonials$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching testimonials, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$testimonials$2e$json__$28$json$29$__["default"];
    }
}
async function saveAllTestimonials(testimonials) {
    await fetch('/api/testimonials', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(testimonials)
    });
}
async function saveTestimonial(testimonial) {
    const allTestimonials = await getTestimonials();
    const index = allTestimonials.findIndex((t)=>t.id === testimonial.id);
    if (index !== -1) {
        allTestimonials[index] = testimonial;
    } else {
        allTestimonials.push(testimonial);
    }
    await saveAllTestimonials(allTestimonials);
}
async function deleteTestimonial(testimonialId) {
    const allTestimonials = await getTestimonials();
    const updatedTestimonials = allTestimonials.filter((t)=>t.id !== testimonialId);
    await saveAllTestimonials(updatedTestimonials);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/testimonials-section.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Trusted by the Best\",\"description\":\"Hear what our valued clients have to say about our products and services.\"}"));}}),
"[project]/src/lib/testimonials-section.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getTestimonialsSection": (()=>getTestimonialsSection),
    "saveTestimonialsSection": (()=>saveTestimonialsSection)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$testimonials$2d$section$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/testimonials-section.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getTestimonialsSection() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/testimonials-section`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$testimonials$2d$section$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching testimonials section content, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$testimonials$2d$section$2e$json__$28$json$29$__["default"];
    }
}
async function saveTestimonialsSection(content) {
    await fetch('/api/testimonials-section', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/certificates.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("[]"));}}),
"[project]/src/lib/certificates.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deleteCertificate": (()=>deleteCertificate),
    "getCertificates": (()=>getCertificates),
    "saveCertificate": (()=>saveCertificate)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$certificates$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/certificates.json (json)");
;
async function getCertificates() {
    try {
        const baseUrl = ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : '';
        const response = await fetch(`${baseUrl}/api/certificates`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$certificates$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching certificates, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$certificates$2e$json__$28$json$29$__["default"];
    }
}
async function saveAllCertificates(certificates) {
    await fetch('/api/certificates', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(certificates)
    });
}
async function saveCertificate(certificate) {
    const allCertificates = await getCertificates();
    const index = allCertificates.findIndex((c)=>c.id === certificate.id);
    if (index !== -1) {
        allCertificates[index] = certificate;
    } else {
        allCertificates.push(certificate);
    }
    await saveAllCertificates(allCertificates);
}
async function deleteCertificate(certificateId) {
    const allCertificates = await getCertificates();
    const updatedCertificates = allCertificates.filter((c)=>c.id !== certificateId);
    await saveAllCertificates(updatedCertificates);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/certificates-section.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Our Certifications\",\"description\":\"We are committed to quality and safety, backed by industry-standard certifications.\"}"));}}),
"[project]/src/lib/certificates-section.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getCertificatesSection": (()=>getCertificatesSection),
    "saveCertificatesSection": (()=>saveCertificatesSection)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$certificates$2d$section$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/certificates-section.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getCertificatesSection() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/certificates-section`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$certificates$2d$section$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching certificates section content, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$certificates$2d$section$2e$json__$28$json$29$__["default"];
    }
}
async function saveCertificatesSection(content) {
    await fetch('/api/certificates-section', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/partners.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("[{\"id\":\"partner-2\",\"name\":\"Royal Kitchen Hotels\",\"logoUrl\":\"https://images.unsplash.com/photo-1635934929590-1ff981bfaef3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxob3RlbCUyMGxvZ298ZW58MHx8fHwxNzYwNzcwNzkzfDA&ixlib=rb-4.1.0&q=80&w=1080\"},{\"id\":\"partner-3\",\"name\":\"Global Exports Inc.\",\"logoUrl\":\"/uploads/1760781577109_IMG-20251015-WA0002.jpg\"},{\"id\":\"partner-4\",\"name\":\"Daily Needs Grocers\",\"logoUrl\":\"https://images.unsplash.com/photo-1707418838325-d035de0e72d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxncm9jZXJ5JTIwbG9nb3xlbnwwfHx8fDE3NjA3NzA3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080\"}]"));}}),
"[project]/src/lib/partners.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deletePartner": (()=>deletePartner),
    "getPartners": (()=>getPartners),
    "savePartner": (()=>savePartner)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$partners$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/partners.json (json)");
;
async function getPartners() {
    try {
        const baseUrl = ("TURBOPACK compile-time falsy", 0) ? ("TURBOPACK unreachable", undefined) : '';
        const response = await fetch(`${baseUrl}/api/partners`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$partners$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching partners, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$partners$2e$json__$28$json$29$__["default"];
    }
}
async function saveAllPartners(partners) {
    await fetch('/api/partners', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(partners)
    });
}
async function savePartner(partner) {
    const allPartners = await getPartners();
    const index = allPartners.findIndex((p)=>p.id === partner.id);
    if (index !== -1) {
        allPartners[index] = partner;
    } else {
        allPartners.push(partner);
    }
    await saveAllPartners(allPartners);
}
async function deletePartner(partnerId) {
    const allPartners = await getPartners();
    const updatedPartners = allPartners.filter((p)=>p.id !== partnerId);
    await saveAllPartners(updatedPartners);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/contact-section.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Get In Touch\",\"description\":\"We're here to help with your inquiries and bulk orders. Reach out to us today!\"}"));}}),
"[project]/src/lib/contact-section.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getContactSection": (()=>getContactSection),
    "saveContactSection": (()=>saveContactSection)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$contact$2d$section$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/contact-section.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getContactSection() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/contact-section`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$contact$2d$section$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching contact section content, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$contact$2d$section$2e$json__$28$json$29$__["default"];
    }
}
async function saveContactSection(content) {
    await fetch('/api/contact-section', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/submissions.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "deleteSubmission": (()=>deleteSubmission),
    "getSubmissions": (()=>getSubmissions),
    "saveSubmission": (()=>saveSubmission)
});
// In-memory store for development session
let submissions = [];
async function getSubmissions() {
    return [
        ...submissions
    ];
}
async function saveSubmission(submissionData) {
    const newSubmission = {
        id: Math.random().toString(36).substring(7),
        ...submissionData,
        timestamp: new Date().toISOString()
    };
    submissions.push(newSubmission);
    return {
        success: true,
        message: "Submission saved"
    };
}
async function deleteSubmission(id) {
    submissions = submissions.filter((s)=>s.id !== id);
    return {
        success: true
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data/seo.json (json)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v(JSON.parse("{\"title\":\"Bhawani Shankar Rice: Pure, Fresh & Quality Indian Rice Varieties\",\"description\":\"Bhawani Shankar Rice delivers pure, fresh, and trusted quality Basmati, Sona Masoori, & Parboiled rice from Indian farms to your table. Experience our legacy of agricultural excellence.\",\"keywords\":\"Bhawani Shankar Rice, Indian rice, pure rice, fresh rice, quality rice, Basmati rice, Sona Masoori rice, Parboiled rice, rice traders, rice distributors, farm-fresh rice\"}"));}}),
"[project]/src/lib/seo.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "getSeoContent": (()=>getSeoContent),
    "saveSeoContent": (()=>saveSeoContent)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$seo$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/lib/data/seo.json (json)");
;
function getBaseUrl() {
    if ("TURBOPACK compile-time truthy", 1) return '';
    "TURBOPACK unreachable";
}
async function getSeoContent() {
    try {
        const baseUrl = getBaseUrl();
        const response = await fetch(`${baseUrl}/api/seo`);
        if (!response.ok) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$seo$2e$json__$28$json$29$__["default"];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching SEO content, falling back to local data', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2f$seo$2e$json__$28$json$29$__["default"];
    }
}
async function saveSeoContent(content) {
    await fetch('/api/seo', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(content)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/admin/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>AdminPage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/footer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/tabs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$login$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/login-view.tsx [app-client] (ecmascript)");
// Import new Tab components
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$home$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/home-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$about$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/about-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$products$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/products-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$gallery$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/gallery-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$testimonials$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/testimonials-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$certificates$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/certificates-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$partners$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/partners-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$contact$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/contact-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$submissions$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/submissions-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$social$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/social-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$legal$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/legal-tab.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$seo$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/tabs/seo-tab.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function AdminPage() {
    _s();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!isAuthenticated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$login$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LoginView"], {
            onLoginSuccess: ()=>setIsAuthenticated(true)
        }, void 0, false, {
            fileName: "[project]/src/app/admin/page.tsx",
            lineNumber: 29,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-screen w-full flex-col bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "container mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-secondary",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tabs"], {
                        defaultValue: "home",
                        className: "mx-auto max-w-4xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                className: "w-full whitespace-nowrap rounded-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsList"], {
                                        className: "inline-flex w-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "home",
                                                children: "Home"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 40,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "about",
                                                children: "About"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 41,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "products",
                                                children: "Products"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 42,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "gallery",
                                                children: "Gallery"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 43,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "testimonials",
                                                children: "Testimonials"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 44,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "certificates",
                                                children: "Certificates"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 45,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "partners",
                                                children: "Partners"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 46,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "contact",
                                                children: "Contact"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 47,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "submissions",
                                                children: "Submissions"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 48,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "social",
                                                children: "Social Media"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 49,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "legal",
                                                children: "Legal"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 50,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                value: "seo",
                                                children: "SEO"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/admin/page.tsx",
                                                lineNumber: 51,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 39,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollBar"], {
                                        orientation: "horizontal",
                                        className: "h-2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/admin/page.tsx",
                                        lineNumber: 53,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "home",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$home$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HomeTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 57,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "about",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$about$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AboutTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 61,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "products",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$products$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductsTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 65,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "gallery",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$gallery$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GalleryTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 69,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "testimonials",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$testimonials$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TestimonialsTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 73,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "certificates",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$certificates$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CertificatesTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 76,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "partners",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$partners$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PartnersTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "contact",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$contact$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContactTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "submissions",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$submissions$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubmissionsTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 89,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "social",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$social$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SocialTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "legal",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$legal$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LegalTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tabs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                value: "seo",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$tabs$2f$seo$2d$tab$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SeoTab"], {}, void 0, false, {
                                    fileName: "[project]/src/app/admin/page.tsx",
                                    lineNumber: 101,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/page.tsx",
                                lineNumber: 100,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/admin/page.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/admin/page.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/src/app/admin/page.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/admin/page.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(AdminPage, "BT2f1XiqCgFHwobQTWR7kond0Ig=");
_c = AdminPage;
var _c;
__turbopack_context__.k.register(_c, "AdminPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_09302321._.js.map