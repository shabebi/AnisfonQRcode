/* ============================================
   Anees Phone - Premium Digital Business Card
   JavaScript
   ============================================ */

(function() {
    "use strict";

    /* === Loading Screen === */
    function initLoadingScreen() {
        var loadingScreen = document.getElementById("loadingScreen");
        
        window.addEventListener("load", function() {
            setTimeout(function() {
                loadingScreen.classList.add("hidden");
            }, 800);
        });

        // Fallback: hide loading screen after 3 seconds regardless
        setTimeout(function() {
            loadingScreen.classList.add("hidden");
        }, 3000);
    }

    /* === Scroll Animations (Intersection Observer) === */
    function initScrollAnimations() {
        var observerOptions = {
            root: null,
            rootMargin: "0px 0px -50px 0px",
            threshold: 0.1
        };

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll(".fade-in").forEach(function(el) {
            observer.observe(el);
        });
    }

    /* === Header Scroll Effect === */
    function initHeaderScroll() {
        var header = document.getElementById("header");
        var ticking = false;

        window.addEventListener("scroll", function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    var currentScroll = window.pageYOffset;
                    if (currentScroll > 50) {
                        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.08)";
                    } else {
                        header.style.boxShadow = "none";
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /* === Smooth Scroll for Anchor Links === */
    function initSmoothScroll() {
        document.querySelectorAll("a[href^=\"#\"]").forEach(function(anchor) {
            anchor.addEventListener("click", function(e) {
                var targetId = this.getAttribute("href");
                if (targetId === "#") return;
                var target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    var headerHeight = document.getElementById("header").offsetHeight;
                    var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                    window.scrollTo({ top: targetPosition, behavior: "smooth" });
                }
            });
        });
    }

    /* === Ripple Effect === */
    function initRippleEffect() {
        var rippleElements = document.querySelectorAll(".btn, .header-btn, .action-card");
        
        rippleElements.forEach(function(el) {
            el.addEventListener("click", function(e) {
                var ripple = document.createElement("span");
                var rect = this.getBoundingClientRect();
                var size = Math.max(rect.width, rect.height);
                var x = e.clientX - rect.left - size / 2;
                var y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = "position:absolute;width:" + size + "px;height:" + size + "px;left:" + x + "px;top:" + y + "px;background:rgba(255,255,255,0.3);border-radius:50%;transform:scale(0);animation:rippleAnim 0.6s ease-out;pointer-events:none;";
                
                this.style.position = "relative";
                this.style.overflow = "hidden";
                this.appendChild(ripple);
                
                setTimeout(function() { ripple.remove(); }, 600);
            });
        });

        if (!document.getElementById("ripple-styles")) {
            var style = document.createElement("style");
            style.id = "ripple-styles";
            style.textContent = "@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }";
            document.head.appendChild(style);
        }
    }

    /* === Lazy Loading Images === */
    function initLazyLoading() {
        var images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(function(img) {
            img.style.opacity = "0";
            img.style.transition = "opacity 0.5s ease";
            if (img.complete) {
                img.style.opacity = "1";
            } else {
                img.addEventListener("load", function() { this.style.opacity = "1"; });
                img.addEventListener("error", function() { this.style.opacity = "1"; });
            }
        });
    }

    /* === Category Cards Horizontal Scroll === */
    function initCategoryScroll() {
        var scrollContainer = document.querySelector(".categories-scroll");
        if (!scrollContainer) return;
        var isDown = false, startX, scrollLeft;

        scrollContainer.addEventListener("mousedown", function(e) {
            isDown = true;
            scrollContainer.style.cursor = "grabbing";
            startX = e.pageX - scrollContainer.offsetLeft;
            scrollLeft = scrollContainer.scrollLeft;
        });
        scrollContainer.addEventListener("mouseleave", function() { isDown = false; scrollContainer.style.cursor = "grab"; });
        scrollContainer.addEventListener("mouseup", function() { isDown = false; scrollContainer.style.cursor = "grab"; });
        scrollContainer.addEventListener("mousemove", function(e) {
            if (!isDown) return;
            e.preventDefault();
            var x = e.pageX - scrollContainer.offsetLeft;
            var walk = (x - startX) * 2;
            scrollContainer.scrollLeft = scrollLeft - walk;
        });
        scrollContainer.style.cursor = "grab";
    }

    /* === Touch Feedback for Mobile === */
    function initTouchFeedback() {
        if ("ontouchstart" in window) {
            var cards = document.querySelectorAll(".action-card, .category-card, .why-card, .contact-card, .branch-card");
            cards.forEach(function(card) {
                card.addEventListener("touchstart", function() { this.style.transform = "scale(0.97)"; }, { passive: true });
                card.addEventListener("touchend", function() { this.style.transform = ""; }, { passive: true });
            });
        }
    }

    /* === Gallery Image Lightbox === */
    function initGalleryLightbox() {
        var galleryItems = document.querySelectorAll(".gallery-item img");
        galleryItems.forEach(function(img) {
            img.style.cursor = "pointer";
            img.addEventListener("click", function() {
                var overlay = document.createElement("div");
                overlay.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:10001;opacity:0;transition:opacity 0.3s ease;cursor:pointer;padding:20px;";
                
                var fullImg = document.createElement("img");
                fullImg.src = this.src.replace(/w=\d+/, "w=1200").replace(/h=\d+/, "h=900");
                fullImg.alt = this.alt;
                fullImg.style.cssText = "max-width:100%;max-height:90vh;border-radius:12px;object-fit:contain;transform:scale(0.9);transition:transform 0.3s ease;";
                
                overlay.appendChild(fullImg);
                document.body.appendChild(overlay);
                document.body.style.overflow = "hidden";
                
                requestAnimationFrame(function() {
                    overlay.style.opacity = "1";
                    fullImg.style.transform = "scale(1)";
                });
                
                overlay.addEventListener("click", function() {
                    overlay.style.opacity = "0";
                    fullImg.style.transform = "scale(0.9)";
                    setTimeout(function() { overlay.remove(); document.body.style.overflow = ""; }, 300);
                });
                
                document.addEventListener("keydown", function closeOnEsc(e) {
                    if (e.key === "Escape") { overlay.click(); document.removeEventListener("keydown", closeOnEsc); }
                });
            });
        });
    }

    /* === Counter Animation for Reviews === */
    function initCounterAnimation() {
        var ratingEl = document.querySelector(".reviews-rating");
        if (!ratingEl) return;

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    animateValue(ratingEl, 0, 4.0, 1500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(ratingEl);
    }

    function animateValue(el, start, end, duration) {
        var startTimestamp = null;
        var step = function(timestamp) {
            if (!startTimestamp) startTimestamp = timestamp;
            var progress = Math.min((timestamp - startTimestamp) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = (start + (end - start) * eased).toFixed(1);
            el.textContent = current + " Rating";
            if (progress < 1) { window.requestAnimationFrame(step); }
        };
        window.requestAnimationFrame(step);
    }

    /* === Initialize All === */
    function init() {
        initLoadingScreen();
        initScrollAnimations();
        initHeaderScroll();
        initSmoothScroll();
        initRippleEffect();
        initLazyLoading();
        initCategoryScroll();
        initTouchFeedback();
        initGalleryLightbox();
        initCounterAnimation();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
