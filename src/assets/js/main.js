(function ($) {
    'use strict';
    /*=============================================
	=              Preloader       =
    =============================================*/
    function preloader() {
        var $p = $('#preloader');
        if ($p.length) {
            $p.css('pointer-events', 'none').fadeOut(200);
        }
    }
    /*=============================================
    =     Offcanvas Menu      =
    =============================================*/
    function offcanvasMenu() {
        $('.menu-tigger').on('click', function () {
            $('.offCanvas__info, .offCanvas__overly').addClass('active');
            return false;
        });
        $('.menu-close, .offCanvas__overly').on('click', function () {
            $('.offCanvas__info, .offCanvas__overly').removeClass('active');
        });
    }
    /*=============================================
	=          Data Background      =
    =============================================*/
    function dataBackground() {
        $('[data-background]').each(function () {
            $(this).css('background-image', 'url(' + $(this).attr('data-background') + ')');
        });
    }
    /*=============================================
	=           Go to top       =
    =============================================*/
    function progressPageLoad() {
        var progressWrap = document.querySelector('.btn-scroll-top');
        if (progressWrap != null) {
            var progressPath = document.querySelector('.btn-scroll-top path');
            var pathLength = progressPath.getTotalLength();
            var offset = 50;
            progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
            progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
            progressPath.style.strokeDashoffset = pathLength;
            progressPath.getBoundingClientRect();
            progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
            window.addEventListener('scroll', function (event) {
                var scroll = document.body.scrollTop || document.documentElement.scrollTop;
                var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                var progress = pathLength - (scroll * pathLength) / height;
                progressPath.style.strokeDashoffset = progress;
                var scrollElementPos = document.body.scrollTop || document.documentElement.scrollTop;
                if (scrollElementPos >= offset) {
                    progressWrap.classList.add('active-progress');
                } else {
                    progressWrap.classList.remove('active-progress');
                }
            });
            progressWrap.addEventListener('click', function (e) {
                e.preventDefault();
                window.scroll({
                    top: 0,
                    left: 0,
                    behavior: 'smooth',
                });
            });
        }
    }
    /*=============================================
	=           Aos Active       =
    =============================================*/
    function aosAnimation() {
        // A page that uses none of these leaves the library out (see
        // scripts-lite.html); initAll() runs these in order, so without the
        // guard the first missing one throws and every init after it,
        // masonryFillter() included, never runs.
        if (typeof AOS === 'undefined') return;
        AOS.init({
            duration: 1000,
            mirror: true,
            once: true,
            disable: 'mobile',
        });
    }
    /*=============================================
	=           counterState       =
    =============================================*/
    function counterState() {
        var counters = document.querySelectorAll('.counter');
        counters.forEach(function (counter) {
            var countTo = counter.getAttribute('data-count');
            var countNum = parseInt(counter.textContent);
            var duration = 4000;
            var stepDuration = duration / Math.abs(countTo - countNum);
            var increment = countTo > countNum ? 1 : -1;
            var timer = setInterval(function () {
                countNum += increment;
                counter.textContent = countNum;
                if (countNum == countTo) {
                    clearInterval(timer);
                    //alert('finished');
                }
            }, stepDuration);
        });
    }
    /*=============================================
	=    		Magnific Popup		      =
    =============================================*/
    function magnificPopup() {
        if (typeof $.fn.magnificPopup !== 'function') return;
        $('.popup-image').magnificPopup({
            type: 'image',
            gallery: {
                enabled: true,
            },
        });
        /* magnificPopup video view */
        $('.popup-video').magnificPopup({
            type: 'iframe',
        });
    }
    /*=============================================
	=    		 Wow Active  	         =
    =============================================*/
    function wowAnimation() {
        var wow = new WOW({
            boxClass: 'wow',
            animateClass: 'animated',
            offset: 0,
            mobile: false,
            live: true,
        });
        wow.init();
    }
    /*=============================================
	=           masonry Active       =
    =============================================*/
    function masonryFillter() {
        var $filter = '.masonry-active',
            $filterItem = '.filter-item',
            $filterMenu = '.filter-menu-active';
        if ($($filter).length > 0 && typeof $.fn.isotope === 'function') {
            var $gridEl = $($filter);
            // The templates grid holds 400 cards, and handing every one to
            // Isotope laid out 200 at a time: a tab switch froze a mid phone
            // for nearly three seconds, and because Isotope stacks the cards on
            // one spot before it positions them the browser counted the lot as
            // on screen and pulled 7 MB of supposedly lazy images at once. So
            // this grid shows a page at a time. Cards past the page carry
            // .is-paged-out, which is display:none, so they are never laid out
            // and never fetch their image until Show more asks for them. Every
            // other grid on the site has no data-type and still arrives whole.
            var PAGE_SIZE = 12;
            var isPaged = $gridEl.is('[data-type]');
            var shown = PAGE_SIZE;
            var $showMore = $('.template-showmore');
            var $showMoreLeft = $showMore.find('.template-showmore__left');

            // The open type and the chosen category are one Isotope selector
            // ('.t-website.property'). A grid without data-type has no type
            // part and filters on the category alone, as it always did.
            function selector() {
                var type = $gridEl.attr('data-type') || '';
                var category = $gridEl.attr('data-category') || '*';
                return category === '*' ? type || '*' : type + category;
            }

            // There are 1057 templates and only the first 200 of each type are
            // in the HTML. Putting all of them there measured 22,537 DOM nodes,
            // and on a 4x throttled CPU one task blocked for 13.5 s and a tab
            // click took 1.8 s, because Isotope walks every item it owns on
            // every filter. At 400 the same click is 137 ms. So the rest live
            // in the JSON named by data-extra and become real cards only as a
            // visitor pages or filters into them.
            var extraUrl = $gridEl.attr('data-extra');
            var catalog = null;
            var catalogPromise = null;

            function typeKey() {
                return ($gridEl.attr('data-type') || '') === '.t-lp' ? 'lp' : 'website';
            }

            // The true size of the current selection, read off the active
            // filter button. The build writes those counts from the same data
            // that produced the cards, so Show more can say how many are really
            // left before the extra list has been fetched at all.
            function activeTotal() {
                var txt = $('[data-type-menu]').not('[hidden]').find('button.active .btn-filter__count').text();
                var n = parseInt(txt, 10);
                return isNaN(n) ? null : n;
            }

            function matchCount() {
                var sel = selector();
                var $items = $gridEl.find($filterItem);
                return (sel === '*' ? $items : $items.filter(sel)).length;
            }

            function loadCatalog() {
                if (catalog) return $.Deferred().resolve(catalog).promise();
                if (!extraUrl || typeof window.fetch !== 'function') {
                    return $.Deferred().resolve(null).promise();
                }
                if (!catalogPromise) {
                    catalogPromise = Promise.resolve(
                        window
                            .fetch(extraUrl)
                            .then(function (r) {
                                if (!r.ok) throw new Error('HTTP ' + r.status);
                                return r.json();
                            })
                            .then(function (data) {
                                catalog = data;
                                return data;
                            })
                            .catch(function (err) {
                                // The inline cards still work; only the tail is lost.
                                console.warn('[templates] extra list unavailable:', err.message);
                                catalogPromise = null;
                                return null;
                            }),
                    );
                }
                return catalogPromise;
            }

            // Mirrors template-card.html. Keep the two in step.
            function renderCard(e, typeClass) {
                var el = document.createElement('div');
                el.className = 'filter-item col-lg-6 col-12 ' + typeClass + ' ' + e.c;
                el.setAttribute('data-tid', e.i);
                el.innerHTML =
                    '<div class="project-item blog-card rounded-4 overflow-hidden position-relative p-md-4 p-3 bg-white mb-6">' +
                    '<div class="blog-card__image position-relative">' +
                    '<div class="zoom-img rounded-3 overflow-hidden">' +
                    '<img class="w-100" src="' + e.g + '" alt="' + e.t + '" width="' + e.w + '" height="' + e.h + '" loading="lazy" decoding="async" />' +
                    '<a class="position-absolute bottom-0 start-0 m-3 text-white-keep btn btn-gradient fw-medium rounded-3 px-3 py-2" href="' + e.u + '" target="_blank" rel="noopener noreferrer">' + e.k + '</a>' +
                    '<a href="' + e.u + '" target="_blank" rel="noopener noreferrer" class="template-preview-overlay rounded-3"><i class="ri-eye-line"></i> Preview</a>' +
                    '</div></div>' +
                    '<div class="blog-card__content mt-4">' +
                    '<h3 class="fw-semibold mb-1">' + e.t + '</h3>' +
                    '<p class="text-300 mb-3">' + e.d + '</p>' +
                    '<div class="d-flex flex-wrap gap-2 mb-3">' +
                    '<span class="badge fw-medium rounded-3 px-2 py-1 fs-7 badge-blue">' + e.b + '</span>' +
                    '<span class="badge fw-medium rounded-3 px-2 py-1 fs-7 badge-green">Responsive</span>' +
                    '</div>' +
                    '<div class="d-flex align-items-center justify-content-between gap-2">' +
                    '<a href="' + e.u + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-secondary btn-preview btn-sm d-inline-flex align-items-center justify-content-center gap-2"><i class="ri-eye-line"></i> <span class="d-none d-sm-inline">Preview</span></a>' +
                    '<a href="#contact" class="btn btn-gradient btn-sm d-inline-flex align-items-center gap-1">Want to build like this? <i class="ri-arrow-right-up-line"></i></a>' +
                    '</div></div></div>';
                return el;
            }

            // Build whatever the current page needs and the DOM does not have
            // yet. Only up to `shown`, so the grid grows a page at a time
            // instead of jumping back to a thousand nodes on the first click.
            function fillGaps() {
                if (!catalog) return 0;
                var key = typeKey();
                var list = catalog[key] || [];
                var cat = ($gridEl.attr('data-category') || '*').replace(/^\./, '');
                var typeClass = key === 'lp' ? 't-lp' : 't-website';
                var frag = document.createDocumentFragment();
                var added = [];

                for (var i = 0, picked = 0; i < list.length && picked < shown; i++) {
                    if (cat !== '*' && list[i].c !== cat) continue;
                    picked++;
                    if ($gridEl.find('[data-tid="' + list[i].i + '"]').length) continue;
                    var el = renderCard(list[i], typeClass);
                    frag.appendChild(el);
                    added.push(el);
                }
                if (!added.length) return 0;

                $gridEl.append(frag);
                $grid.isotope('appended', $(added));
                if (window.ResizeObserver && cardObserver) {
                    for (var j = 0; j < added.length; j++) cardObserver.observe(added[j]);
                }
                return added.length;
            }

            // Page out everything past the current page, tell Show more how many
            // are still behind it, and hand back the selector to filter on.
            function pageSelector() {
                var sel = selector();
                var $items = $gridEl.find($filterItem);
                var $matches = sel === '*' ? $items : $items.filter(sel);
                $items.removeClass('is-paged-out');
                $matches.slice(shown).addClass('is-paged-out');
                // Count against the real total, not the slice of it that
                // happens to be in the DOM, or the button would disappear while
                // hundreds of templates were still waiting in the extra list.
                var total = activeTotal();
                var left = Math.max(0, (total === null ? $matches.length : total) - shown);
                $showMoreLeft.text(left ? left : '');
                $showMore.toggleClass('d-none', left === 0);
                return (sel === '*' ? '*' : sel) + ':not(.is-paged-out)';
            }

            // Init immediately so filter buttons work right away —
            // waiting for imagesLoaded delays interactivity and causes
            // a visible snap when it finally initializes.
            var $grid = $gridEl.isotope({
                itemSelector: $filterItem,
                filter: isPaged ? pageSelector() : selector(),
                // Cards swap into place instead of flying and scaling there;
                // the only motion on a filter is the short grid fade below.
                transitionDuration: 0,
                masonry: {
                    // use outer width of grid-sizer for columnWidth
                    // columnWidth: 1,
                    columnWidth: '.grid-sizer',
                },
            });
            // Relayout as images arrive, but coalesced and never mid-transition.
            //
            // The showcase images are lazy, so filtering into a category for the
            // first time starts a burst of loads. Relaying out on every single
            // one restarted the filter animation each time, which is the stutter
            // you see on the first filter into a category and never again once
            // the images are cached. Card heights are already reserved by the
            // width/height attributes the build stamps on each image, so a
            // relayout per image buys nothing.
            var relayoutTimer = null;
            var relayoutPending = false;
            var isArranging = false;

            function runRelayout() {
                relayoutPending = false;
                $grid.isotope('layout');
            }

            function scheduleRelayout() {
                relayoutPending = true;
                if (relayoutTimer) clearTimeout(relayoutTimer);
                relayoutTimer = setTimeout(function () {
                    relayoutTimer = null;
                    // Mid-filter: leave it to arrangeComplete below, otherwise
                    // we would interrupt the transition we are trying to protect.
                    if (isArranging) return;
                    runRelayout();
                }, 150);
            }

            // Everything except the paged grid. imagesLoaded reports a load by
            // pointing a proxy Image at every img it is handed, so on the
            // templates page it fetched all 400 showcase files itself and undid
            // the paging: 7 MB pulled for the 12 cards on screen. Those images
            // carry the width and height the build stamps on them, so each card
            // reserves its height before the image lands and a relayout per
            // image buys nothing there; the observer and the font hook below
            // still catch a card that really does change size.
            if (!isPaged) $grid.imagesLoaded().progress(scheduleRelayout);

            // On a slow phone the grid is laid out while the web font and the
            // stylesheet are still landing. The cards then shrink, but their
            // positions stayed put until the page load event, leaving big
            // holes between them. Relayout whenever a card changes size.
            if (window.ResizeObserver) {
                var cardObserver = new ResizeObserver(scheduleRelayout);
                $($filter).find($filterItem).each(function () {
                    cardObserver.observe(this);
                });
            }
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(scheduleRelayout);
            }

            $grid.on('arrangeComplete', function () {
                isArranging = false;
                if (relayoutPending && !relayoutTimer) runRelayout();
            });

            // A filter or a tab click starts the list again at page one. Show
            // more keeps the page it has grown to and skips the fade, so the
            // cards already on screen do not blink each time the list grows.
            function arrange(keepPage) {
                isArranging = true;
                $grid.isotope({ filter: isPaged ? pageSelector() : selector() });
                if (keepPage) return;
                // Restart the fade on every click (see .is-fading-in).
                $grid.removeClass('is-fading-in');
                void $grid[0].offsetWidth;
                $grid.addClass('is-fading-in');
            }

            function applyFilter(keepPage) {
                if (!keepPage) shown = PAGE_SIZE;
                // Only reach for the network when this page actually needs a
                // card the DOM does not hold. Every click that the inline 400
                // can already answer stays synchronous and as quick as before.
                var total = activeTotal();
                var need = total === null ? shown : Math.min(shown, total);
                if (isPaged && extraUrl && matchCount() < need) {
                    loadCatalog().then(function () {
                        fillGaps();
                        arrange(keepPage);
                    });
                    return;
                }
                arrange(keepPage);
            }

            $showMore.on('click', '[data-showmore]', function () {
                shown += PAGE_SIZE;
                applyFilter(true);
            });

            // One handler, and the active class moves first: applyFilter reads
            // the total off the active button, so splitting these in two had
            // the first click on a category still reporting the previous
            // button's count ("Show more 524" on a category of 64).
            $($filterMenu).on('click', 'button', function (event) {
                event.preventDefault();
                $(this).addClass('active');
                $(this).siblings('.active').removeClass('active');
                $grid.attr('data-category', $(this).attr('data-filter'));
                applyFilter();
            });

            // Type tabs: swap which category row is on show, reset it to All so
            // the counts next to the buttons always describe what is listed, and
            // re-filter. The cards for both types stay in the HTML, so the
            // switch is instant and every card is still there for a crawler.
            $('.template-type').on('click', 'button[data-type]', function () {
                var type = $(this).attr('data-type');
                $(this).addClass('active').attr('aria-selected', 'true');
                $(this).siblings('[data-type]').removeClass('active').attr('aria-selected', 'false');
                $('[data-type-menu]').each(function () {
                    var mine = $(this).attr('data-type-menu') === type;
                    this.hidden = !mine;
                    if (mine) {
                        $(this).find('button').removeClass('active').first().addClass('active');
                    }
                });
                $grid.attr('data-type', type).attr('data-category', '*');
                applyFilter();
            });
        }
    }
    function customSwiper() {
        if (typeof Swiper === 'undefined') return;
        const sliderone = new Swiper('.slider-one', {
            slidesPerView: 2,
            spaceBetween: 20,
            slidesPerGroup: 1,
            centeredSlides: false,
            loop: true,
            autoplay: {
                delay: 4000,
            },
            breakpoints: {
                1200: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 2,
                },
                576: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
        const slidertwo = new Swiper('.slider-two', {
            slidesPerView: 1,
            // spaceBetween: 20,
            slidesPerGroup: 1,
            centeredSlides: false,
            loop: true,
            autoplay: {
                delay: 4000,
            },
            pagination: {
                el: '.swiper-pagination',
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
        const slider1 = new Swiper('.slider-1', {
            slidesPerView: 3,
            spaceBetween: 20,
            slidesPerGroup: 1,
            centeredSlides: false,
            loop: true,
            autoplay: {
                delay: 4000,
            },
            breakpoints: {
                1200: {
                    slidesPerView: 3,
                },
                992: {
                    slidesPerView: 3,
                },
                768: {
                    slidesPerView: 2,
                },
                576: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
            },
        });
        const slider2 = new Swiper('.slider-2', {
            slidesPerView: 2,
            spaceBetween: 30,
            slidesPerGroup: 1,
            centeredSlides: false,
            loop: true,
            autoplay: {
                delay: 4000,
            },
            breakpoints: {
                // three testimonials once the full-width row has room for them
                1200: {
                    slidesPerView: 3,
                },
                992: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 2,
                },
                576: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
            pagination: {
                el: '.swiper-pagination',
            },
        });
    }
    function carauselScroll() {
        if (typeof $.fn.carouselTicker !== 'function') return;
        $('.carouselTicker-left').each(function () {
            $(this).carouselTicker({
                direction: 'prev',
                speed: 1,
                delay: 30,
            });
        });
        $('.carouselTicker-right').each(function () {
            $(this).carouselTicker({
                direction: 'next',
                speed: 1,
                delay: 30,
            });
        });
    }
    function odometerCounter() {
        if (typeof $.fn.appear !== 'function') return;
        if ($('.odometer').length > 0) {
            $('.odometer').appear(function (e) {
                var odo = $('.odometer');
                odo.each(function () {
                    var countNumber = $(this).attr('data-count');
                    $(this).html(countNumber);
                });
            });
        }
    }
    $('.change-price-plan li a').on('click', function (e) {
        e.preventDefault();
        $('.change-price-plan li a').removeClass('active');
        $(this).addClass('active');
        var type = $(this).attr('data-type');
        if (type == 'monthly') {
            $('.text-price-standard').html('49');
            $('.text-type-standard').html('/ month');
            $('.text-price-business').html('69');
            $('.text-type-business').html('/ month');
            $('.text-price-enterprise').html('99');
            $('.text-type-enterprise').html('/ month');
        } else {
            $('.text-price-standard').html('441');
            $('.text-type-standard').html('/ year');
            $('.text-price-business').html('621');
            $('.text-type-business').html('/ year');
            $('.text-price-enterprise').html('891');
            $('.text-type-enterprise').html('/ year');
        }
    });
    function inputFocus() {
        $('input')
            .focus(function () {
                $(this).closest('div.input-group').addClass('focus');
            })
            .blur(function () {
                $(this).closest('div.input-group').removeClass('focus');
            });
        $('textarea')
            .focus(function () {
                $(this).closest('div.input-group').addClass('focus');
            })
            .blur(function () {
                $(this).closest('div.input-group').removeClass('focus');
            });
        $('select')
            .focus(function () {
                $(this).closest('div.input-group').addClass('focus');
            })
            .blur(function () {
                $(this).closest('div.input-group').removeClass('focus');
            });
    }
    function mobileHeaderActive() {
        var navbarTrigger = $('.burger-icon'),
            navCanvas = $('.burger-icon-2'),
            closeCanvas = $('.close-canvas'),
            endTrigger = $('.mobile-menu-close'),
            container = $('.mobile-header-active'),
            containerCanvas = $('.sidebar-canvas-wrapper'),
            wrapper4 = $('body');
        wrapper4.prepend('<div class="body-overlay-1"></div>');
        navbarTrigger.on('click', function (e) {
            navbarTrigger.toggleClass('burger-close');
            e.preventDefault();
            container.toggleClass('sidebar-visible');
            wrapper4.toggleClass('mobile-menu-active');
        });
        endTrigger.on('click', function () {
            container.removeClass('sidebar-visible');
            wrapper4.removeClass('mobile-menu-active');
        });
        var $offCanvasNav = $('.mobile-menu'),
            $offCanvasNavSubMenu = $offCanvasNav.find('.sub-menu');
        /*Add Toggle Button With Off Canvas Sub Menu*/
        $offCanvasNavSubMenu.parent().prepend('<span class="menu-expand"><i class="arrow-small-down"></i></span>');
        /*Close Off Canvas Sub Menu*/
        $offCanvasNavSubMenu.slideUp();
        /*Category Sub Menu Toggle*/
        $offCanvasNav.on('click', 'li a, li .menu-expand', function (e) {
            var $this = $(this);
            if (
                $this
                    .parent()
                    .attr('class')
                    .match(/\b(menu-item-has-children|has-children|has-sub-menu)\b/) &&
                ($this.attr('href') === '#' || $this.hasClass('menu-expand'))
            ) {
                e.preventDefault();
                if ($this.siblings('ul:visible').length) {
                    $this.parent('li').removeClass('active');
                    $this.siblings('ul').slideUp();
                } else {
                    $this.parent('li').addClass('active');
                    $this.closest('li').siblings('li').removeClass('active').find('li').removeClass('active');
                    $this.closest('li').siblings('li').find('ul:visible').slideUp();
                    $this.siblings('ul').slideDown();
                }
            }
        });
        // A real link closes the menu. On the same page (#contact) nothing
        // reloads, so without this the menu stayed open over the section the
        // visitor just jumped to.
        $offCanvasNav.on('click', 'li a', function () {
            var href = $(this).attr('href');
            if (!href || href === '#') return;
            navbarTrigger.removeClass('burger-close');
            container.removeClass('sidebar-visible');
            wrapper4.removeClass('mobile-menu-active');
        });
    }
    /*=============================================
	=           Navbar Height Variable       =
    =============================================*/
    function navHeightVar() {
        // The header is sticky (see _customize.scss). Expose its height as
        // --nav-h so anchors and the sticky work cards sit below it.
        var nav = document.querySelector('header .navbar');
        if (!nav) return 0;
        function update() {
            document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
        }
        update();
        window.addEventListener('resize', update);
        return nav.offsetHeight;
    }
    function cardScroll() {
        if ($('.cards').length > 0) {
            const { ScrollObserver, valueAtPercentage } = aat;
            const cardsContainer = document.querySelector('.cards');
            const cards = document.querySelectorAll('.card-custom');
            cardsContainer.style.setProperty('--cards-count', cards.length);
            // Every row is as tall as the tallest card. Measured again whenever
            // a card changes size, because the first measure runs before the
            // web font and images land and came out too tall on phones.
            function sizeRows() {
                var tallest = 0;
                cards.forEach(function (card) {
                    tallest = Math.max(tallest, card.querySelector('.card__inner').offsetHeight);
                });
                cardsContainer.style.setProperty('--card-height', `${tallest}px`);
                pinCards();
            }
            // A card sticks under the navbar, 20px lower than the one before
            // it. On a short screen that pushes the bottom of a tall card
            // (the client and tools rows) below the fold, and the next card
            // covers it before it can be read. Such a card sticks higher
            // instead, just far enough that its bottom stays on screen. On a
            // screen with room to spare nothing changes.
            function pinCards() {
                var navH = (document.querySelector('header .navbar') || { offsetHeight: 0 }).offsetHeight;
                var screenH = document.documentElement.clientHeight;
                cards.forEach(function (card) {
                    var pad = parseFloat(card.style.paddingTop) || 0;
                    var innerH = card.querySelector('.card__inner').offsetHeight;
                    var fits = screenH - 16 - pad - innerH;
                    if (fits < navH) card.style.setProperty('top', `${fits}px`, 'important');
                    else card.style.removeProperty('top');
                });
            }
            sizeRows();
            window.addEventListener('resize', pinCards);
            if (window.ResizeObserver) {
                var rowObserver = new ResizeObserver(sizeRows);
                cards.forEach(function (card) {
                    rowObserver.observe(card.querySelector('.card__inner'));
                });
            }
            // The rows are sized from the first card, but each later card gets
            // 20px more top padding below, so the last one overflows its row by
            // (count - 1) * 20px and eats into the section's bottom spacing.
            cardsContainer.style.paddingBottom = `${(cards.length - 1) * 20}px`;
            Array.from(cards).forEach((card, index) => {
                const offsetTop = 20 + index * 20;
                card.style.paddingTop = `${offsetTop}px`;
                if (index === cards.length - 1) {
                    pinCards();
                    return;
                }
                const toScale = 1 - (cards.length - 1 - index) * 0.1;
                const nextCard = cards[index + 1];
                const cardInner = card.querySelector('.card__inner');
                // Cards stick below the navbar, so the scale effect starts
                // that much lower too.
                const navH = (document.querySelector('header .navbar') || { offsetHeight: 0 }).offsetHeight;
                ScrollObserver.Element(nextCard, {
                    offsetTop: offsetTop + navH,
                    offsetBottom: window.innerHeight - card.clientHeight - navH,
                }).onScroll(({ percentageY }) => {
                    cardInner.style.scale = valueAtPercentage({
                        from: 1,
                        to: toScale,
                        percentage: percentageY,
                    });
                    cardInner.style.filter = `brightness(${valueAtPercentage({
                        from: 1,
                        to: 0.6,
                        percentage: percentageY,
                    })})`;
                });
            });
        }
    }
    /*=============================================
	=           Active Nav Link       =
    =============================================*/
    function activeNavLink() {
        // Menu links are clean URLs ("/work"), so compare normalised page keys
        // rather than raw strings. Case study pages (/work-*) light up
        // Portfolio, and a blog post lights up Blog.
        function pageKey(url) {
            var key = (url || '').split(/[?#]/)[0].replace(/\/+$/, '').split('/').pop().replace(/\.html$/, '');
            if (!key || key === 'index') return 'home';
            if (key.indexOf('work') === 0) return 'work';
            if (key.indexOf('blog') === 0) return 'blog';
            return key;
        }
        var current = pageKey(window.location.pathname);
        var $links = $('.navbar-nav .nav-link, .mobile-menu .nav-link, .navbar-nav .sub-menu a, .mobile-menu .sub-menu a');
        $links.removeClass('active').removeAttr('aria-current');

        $links.each(function () {
            var href = $(this).attr('href');
            if (!href || href.charAt(0) === '#' || /^[a-z]+:/i.test(href)) return;
            if (pageKey(href) === current) {
                $(this).addClass('active').attr('aria-current', 'page');
                $(this).closest('.has-children').children('.nav-link').addClass('active');
            }
        });

        $('.navbar-nav .nav-link, .mobile-menu .nav-link').on('click', function () {
            var href = $(this).attr('href');
            if (href && href.startsWith('#')) {
                $('.navbar-nav .nav-link, .mobile-menu .nav-link').removeClass('active');
                $(this).addClass('active');
            }
        });
    }
    /*=============================================
	=       Contact Form WhatsApp Redirect        =
    =============================================*/
    function contactFormWhatsApp() {
        $(document).on('submit', '.section-contact-1 form, .section-contact-2 form, form.contact-form', function (e) {
            e.preventDefault();
            var $form = $(this);
            var name = ($form.find('input[name="name"], #name').val() || '').trim();
            var email = ($form.find('input[name="email"], #email').val() || '').trim();
            var phone = ($form.find('input[name="phone"], #phone').val() || '').trim();
            var subject = ($form.find('input[name="subject"], #subject').val() || '').trim();
            var message = ($form.find('textarea[name="message"], #message').val() || '').trim();

            var whatsappNumber = '6281228512171';

            var text = 'Hello Ari,\n\nI am contacting you from your website portfolio:\n';
            if (name) text += 'Name: ' + name + '\n';
            if (email) text += 'Email: ' + email + '\n';
            if (phone) text += 'Phone: ' + phone + '\n';
            if (subject) text += 'Subject: ' + subject + '\n';
            if (message) text += '\n Message:\n' + message;

            var waUrl = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(text);
            window.open(waUrl, '_blank');
        });
    }
    /*=============================================
	=       Hero Animated Title Rotator           =
    =============================================*/
    // The hero figure: the stack tiles orbiting the mark. The drift itself is
    // CSS (hero-orbit.scss), so the figure is correct and already moving with
    // no JS at all. This only adds the entrance and stops the loop whenever
    // nobody can see it.
    function heroOrbit() {
        var orbit = document.querySelector('[data-hero-orbit]');
        if (!orbit) return;

        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // A loop nobody is looking at is wasted battery: hold it when the hero
        // is scrolled away and when the tab goes to the background. .is-held
        // pauses the rings and the counter-rotations on the same frame, so
        // they resume still aligned.
        function hold(on) {
            orbit.classList.toggle('is-held', !!on);
        }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(
                function (entries) {
                    hold(!entries[0].isIntersecting);
                },
                { threshold: 0 },
            ).observe(orbit);
        }
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) hold(true);
        });

        // Everything above is the real behaviour. The entrance below is the
        // flourish, so it is skipped entirely when the library is missing, the
        // visitor asked for less movement, or the page opened in a background
        // tab: the CSS end state is already what the page renders, and a tween
        // that starts from opacity 0 must never be the thing standing between
        // a visitor and the content. A hidden tab gets no rAF, so the timeline
        // would stall with all seven tiles invisible.
        if (reduced || typeof gsap === 'undefined' || document.hidden) return;

        var rings = orbit.querySelector('.hero-orbit__rings');
        var tl = gsap.timeline({ delay: 0.15 });

        // Same guarantee for a tab hidden part-way through: if the timeline is
        // not done when it should be, snap it to the end rather than leave the
        // stack half arrived.
        var safety = setTimeout(function () {
            if (tl.progress() < 1) tl.progress(1);
        }, 3500);
        tl.eventCallback('onComplete', function () {
            clearTimeout(safety);
        });

        tl.from(orbit.querySelector('.hero-orbit__core'), {
            scale: 0.55,
            opacity: 0,
            duration: 0.55,
            ease: 'expo.out',
        })
            // Scaling the wrapper carries every tile out of the core along its
            // own radius, which is the one authored moment here.
            .from(rings, { scale: 0.42, duration: 1.05, ease: 'expo.out' }, '-=0.35')
            .from(
                orbit.querySelectorAll('.hero-orbit__face'),
                { opacity: 0, duration: 0.45, stagger: 0.055, ease: 'power2.out' },
                '-=0.95',
            )
            .from(
                orbit.querySelectorAll('.hero-orbit__path'),
                { opacity: 0, scale: 0.9, duration: 0.8, stagger: 0.1, ease: 'expo.out' },
                '-=1',
            );
    }

    // Swaps the word in "Building ___" under the hero title. The line keeps
    // its height, so a fade out and a fade in are the whole animation; the
    // h1 above it no longer moves at all. Keep the list in step with the
    // visually hidden text in hero-1.html.
    function heroBuilding() {
        var word = document.querySelector('[data-hero-building]');
        if (!word) return;

        var words = ['AI agents', 'internal tools', 'web apps', 'automations'];

        // Reduced motion gets the whole list as plain text instead of a
        // word that changes on its own, and the hidden copy goes so a screen
        // reader does not hear it twice.
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            var hidden = word.nextElementSibling;
            if (hidden && hidden.classList.contains('visually-hidden')) hidden.remove();
            word.textContent = words.slice(0, -1).join(', ') + ' and ' + words[words.length - 1];
            return;
        }

        var i = 0;
        setInterval(function () {
            // Timers still fire in a background tab; nobody is reading it.
            if (document.hidden) return;
            word.classList.add('is-leaving');
            setTimeout(function () {
                i = (i + 1) % words.length;
                word.textContent = words[i];
                word.classList.remove('is-leaving');
                word.classList.add('is-entering');
                // First frame commits the start offset with transitions off,
                // the second lets the word glide up into place.
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        word.classList.remove('is-entering');
                    });
                });
            }, 350);
        }, 2600);
    }
    // The free demo offer (partials/free-demo.html). It never meets a visitor
    // at the door: it waits until they scroll past the first screen or stay
    // 25 seconds, shows once, and then stays away for 30 days. On a phone it
    // opens without a backdrop as a card at the bottom, because a mobile popup
    // that covers the page is what Google counts as intrusive. ?free-demo in
    // the URL opens it straight away, for checking it.
    function freeDemo() {
        var dialog = document.getElementById('free-demo');
        if (!dialog || typeof dialog.showModal !== 'function') return;

        var KEY = 'freeDemoSeen';
        var forced = /[?&]free-demo(?:[=&]|$)/.test(window.location.search);

        if (!forced) {
            try {
                var seen = parseInt(localStorage.getItem(KEY), 10);
                if (seen && Date.now() - seen < 30 * 24 * 60 * 60 * 1000) return;
            } catch (e) {
                // Storage blocked: it shows on this visit and may show again.
            }
        }

        var phone = window.matchMedia('(max-width: 767.98px)');
        var timer = null;
        var shown = false;

        function open() {
            if (shown || dialog.open) return;
            // A visitor in the menu or another dialog is busy; the next
            // trigger gets another chance.
            if (document.querySelector('dialog[open], .offCanvas__info.active, .mobile-header-active.sidebar-visible')) return;
            shown = true;
            stop();
            // Counted when it is seen, not when it is closed: leaving the
            // page with it open should not bring it back on the next one.
            try {
                localStorage.setItem(KEY, String(Date.now()));
            } catch (e) {}
            document.body.classList.add('free-demo-open');
            if (phone.matches) dialog.show();
            else dialog.showModal();
        }

        function onScroll() {
            if (window.scrollY > window.innerHeight * 0.9) open();
        }

        function onTimer() {
            if (!document.hidden) return open();
            // Twenty five seconds in a background tab is not twenty five
            // seconds of reading: wait for the visitor to come back.
            document.addEventListener('visibilitychange', function back() {
                if (document.hidden) return;
                document.removeEventListener('visibilitychange', back);
                open();
            });
        }

        function stop() {
            clearTimeout(timer);
            window.removeEventListener('scroll', onScroll);
        }

        dialog.addEventListener('close', function () {
            document.body.classList.remove('free-demo-open');
        });

        dialog.addEventListener('click', function (event) {
            // The dialog has no padding of its own, so a click that lands on
            // it rather than inside the card is a click on the backdrop.
            if (event.target === dialog || event.target.closest('[data-free-demo-close]')) {
                dialog.close();
            } else if (event.target.closest('[data-free-demo-go]')) {
                // Let the link open WhatsApp or the mail app first.
                setTimeout(function () {
                    dialog.close();
                }, 0);
            }
        });

        // Esc closes a modal dialog by itself; the phone card is not modal.
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && dialog.open) dialog.close();
        });

        if (forced) return open();
        window.addEventListener('scroll', onScroll, { passive: true });
        timer = setTimeout(onTimer, 25000);
    }
    /*=============================================
	=           Image Skeleton       =
    =============================================*/
    function imageSkeleton() {
        // Every image that hasn't finished loading gets .is-loading, which
        // the stylesheet draws as a shimmering placeholder in the image's
        // reserved box. Logos, icons and SVGs are skipped. Masonry grids are
        // relaid out by masonryFillter(), which already waits for filters.
        document.querySelectorAll('img').forEach(function (img) {
            if (img.closest('header, footer, .navbar, #preloader, .offCanvas__info, .mobile-header-active')) return;
            if (/\.svg(\?|#|$)/i.test(img.getAttribute('src') || '')) return;
            if (img.complete && img.naturalWidth > 0) return;
            img.classList.add('is-loading');
            img.addEventListener(
                'load',
                function () {
                    img.classList.remove('is-loading');
                },
                { once: true }
            );
            img.addEventListener(
                'error',
                function () {
                    img.classList.remove('is-loading');
                },
                { once: true }
            );
        });
    }
    /*=============================================
	=           Page Initialization       =
    =============================================*/
    function initAll() {
        preloader();
        imageSkeleton();
        dataBackground();
        heroBuilding();
        freeDemo();
        heroOrbit();
        progressPageLoad();
        offcanvasMenu();
        aosAnimation();
        counterState();
        customSwiper();
        magnificPopup();
        wowAnimation();
        carauselScroll();
        odometerCounter();
        masonryFillter();
        inputFocus();
        mobileHeaderActive();
        navHeightVar();
        cardScroll();
        activeNavLink();
        contactFormWhatsApp();
    }

    $(function () {
        initAll();
        setTimeout(preloader, 350);
    });

    $(window).on('load', function () {
        preloader();
        if (typeof $.fn.isotope === 'function') {
            // Only a grid masonryFillter() has already set up. Every script on
            // the page is deferred, so jQuery schedules its ready callback on a
            // timeout; since the templates grid stopped waiting on 7 MB of
            // images, load fires about 30 ms after DOMContentLoaded and on a
            // slow phone it gets in before that callback runs. Isotope then
            // logs an error for a method call on a grid it has not built yet.
            // A grid initialized after this lays itself out on init anyway.
            $('.masonry-active').each(function () {
                if ($(this).data('isotope')) $(this).isotope('layout');
            });
        }
    });
})(jQuery);
