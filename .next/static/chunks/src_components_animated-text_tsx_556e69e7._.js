(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/components/animated-text.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>AnimatedText)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const textOptions = [
    "status meetings.",
    "chaos.",
    "reports.",
    "sync-ups.",
    "daily standups.",
    "handoff docs.",
    "manual updates.",
    "project trackers.",
    "alignment calls.",
    "status pings."
];
function AnimatedText() {
    _s();
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [displayText, setDisplayText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isDeleting, setIsDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showCursor, setShowCursor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedText.useEffect": ()=>{
            const currentText = textOptions[currentIndex];
            const timeout = setTimeout({
                "AnimatedText.useEffect.timeout": ()=>{
                    if (!isDeleting) {
                        // Typing
                        if (displayText.length < currentText.length) {
                            setDisplayText(currentText.slice(0, displayText.length + 1));
                        } else {
                            // Finished typing, wait then start deleting
                            setTimeout({
                                "AnimatedText.useEffect.timeout": ()=>setIsDeleting(true)
                            }["AnimatedText.useEffect.timeout"], 1500);
                        }
                    } else {
                        // Deleting
                        if (displayText.length > 0) {
                            setDisplayText(displayText.slice(0, -1));
                        } else {
                            // Finished deleting, move to next text
                            setIsDeleting(false);
                            setCurrentIndex({
                                "AnimatedText.useEffect.timeout": (prevIndex)=>(prevIndex + 1) % textOptions.length
                            }["AnimatedText.useEffect.timeout"]);
                        }
                    }
                }
            }["AnimatedText.useEffect.timeout"], isDeleting ? 50 : 100) // Faster deleting, slower typing
            ;
            return ({
                "AnimatedText.useEffect": ()=>clearTimeout(timeout)
            })["AnimatedText.useEffect"];
        }
    }["AnimatedText.useEffect"], [
        displayText,
        isDeleting,
        currentIndex
    ]);
    // Cursor blinking effect
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedText.useEffect": ()=>{
            const cursorInterval = setInterval({
                "AnimatedText.useEffect.cursorInterval": ()=>{
                    setShowCursor({
                        "AnimatedText.useEffect.cursorInterval": (prev)=>!prev
                    }["AnimatedText.useEffect.cursorInterval"]);
                }
            }["AnimatedText.useEffect.cursorInterval"], 500);
            return ({
                "AnimatedText.useEffect": ()=>clearInterval(cursorInterval)
            })["AnimatedText.useEffect"];
        }
    }["AnimatedText.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "relative inline-block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-normal",
                children: displayText
            }, void 0, false, {
                fileName: "[project]/src/components/animated-text.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-normal ${showCursor ? "opacity-100" : "opacity-0"} transition-opacity duration-100`,
                children: "|"
            }, void 0, false, {
                fileName: "[project]/src/components/animated-text.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/animated-text.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
_s(AnimatedText, "TWS6xlNVstbHRF4bMCS/xnYXOLU=");
_c = AnimatedText;
var _c;
__turbopack_context__.k.register(_c, "AnimatedText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_components_animated-text_tsx_556e69e7._.js.map