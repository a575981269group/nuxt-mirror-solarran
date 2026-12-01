
                    // Move elements to the target location
                    function moveElement(tarEl,tarTagName){
                        document.querySelectorAll(tarEl).forEach(item => {
                            const prevElement = item.previousElementSibling;
                            if (prevElement && prevElement.tagName === tarTagName) {
                                const parent = item.parentNode;
                                parent.insertBefore(item, prevElement);
                            }
                        });
                    }
                    window.addEventListener("DOMContentLoaded", function() {
                        moveElement('.pie-chart','P')
                        moveElement('.third-img','P')
                        moveElement('.product-outline','P')
                    })
                    // Convert anchor points into title names
                    if($('.wp-block-heading').length){
                        $('.wp-block-heading').each((i,item)=>{
                            let title = filterAndReplaceSpaces($(item).text());
                            $(item).attr('id',title);
                            $('.lwptoc_itemWrap .lwptoc_item').eq(i).find('a').attr('href','#'+title);
                            $('.table-of-contents ul .list-item').eq(i).find('a').attr('href','#'+title);
                        })
                    }
                    function filterAndReplaceSpaces(str) {
                        // Use regular expressions to filter out special symbols, retaining only letters, numbers, and spaces
                        const filteredStr = str.replace(/[^a-zA-Z0-9\s]/g, '');

                        // Replace spaces between words with -
                        const result = filteredStr.replace(/\s+/g, '-');

                        return result.toLowerCase();
                    }
                    function getVisibleHeight(element) {
                        const rect = element.getBoundingClientRect();
                        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

                        // Calculate the visible height of the element in the viewport
                        let visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
                        const scrollTop = document.documentElement.scrollTop;
                        if(scrollTop == 0){
                            visibleHeight = rect.bottom - rect.top
                        }
                        // If the element is completely outside the viewport, return 0
                        return Math.max(0, visibleHeight);
                    }
                    let isScrolling = false;
                    // Sidebar progress bar
                    let progressBar = document.querySelector('.progress-tracker .current-progress');
                    // Percentage display
                    let progressPercentage = document.querySelector('.progress-tracker .current-progress-percentage');
                    // Scroll content area
                    let scrollContainer = document.querySelector('.widget-container');
                    // Get navigation items and content area
                    const navItems = document.querySelectorAll('.widget-body .list-wrapper li');
                    const sections = document.querySelectorAll('.widget-container .wp-block-heading');
                    window.addEventListener('scroll', function () {
                        if (!isScrolling) {
                            isScrolling = true;
                            requestAnimationFrame(() => {
                                if(progressBar && scrollContainer){
                                    // Browse progress bar
                                    setProgress(scrollContainer,progressBar,progressPercentage);
                                }
                                // Anchor Navigation Update
                                if(navItems.length && sections.length){
                                    initAnchorNavigation(navItems,sections)
                                }
                                isScrolling = false;
                            });
                        }
                    });
                    // Page scrolling progress bar
                    function setProgress(scrollContainer,progressBar,progressPercentage){
                        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                        const clientHeight = document.documentElement.clientHeight || window.innerHeight;
                        // Get the distance between the content area of the article and the top
                        const distanceToTop = scrollContainer.getBoundingClientRect().top + window.scrollY;
                        // The actual height is the height of the article content - the height of the viewport + distanceToTop；
                        const realHeight = scrollContainer.offsetHeight - clientHeight + distanceToTop;
                        // Initial scrolling distance : distanceToTop
                        let scrollPercentage = (distanceToTop / realHeight) * 100;
                        // When the page scrolls to the content area
                        if(scrollTop > distanceToTop){
                            // Rolling distance : scrollTop
                            scrollPercentage = (scrollTop / realHeight) * 100;
                        }
                        if(scrollPercentage > 100){
                            scrollPercentage = 100;
                        }
                        progressBar.style.width = scrollPercentage.toFixed(2) + '%';
                        progressPercentage.innerHTML = scrollPercentage.toFixed(0) + '%';
                        if(progressBar.offsetWidth > progressPercentage.offsetWidth){
                            progressPercentage.classList.add('show')
                        }else{
                            progressPercentage.classList.remove('show')
                        }
                    }
                    function initAnchorNavigation(navItems, sections){
                        // Store the current content area
                        let currentSection = '';
                        // Lock the current content area
                        sections.forEach(section => {
                            const sectionTop = section.offsetTop;
                            const sectionHeight = section.offsetHeight;
                            // Determine whether the current scrolling position is within this area
                            if (pageYOffset >= sectionTop - sectionHeight - 100 && sectionTop > 0 && sectionHeight > 0) {
                                currentSection = section.getAttribute('id');
                            }
                        });
                        // Update anchor navigation highlight
                        navItems.forEach(item => {
                            item.classList.remove('active');
                            const link = item.querySelector('a');
                            if (link.getAttribute('href').substring(1) === currentSection) {
                                item.classList.add('active');
                            }
                        });
                    }
                    window.onload = function(){
                        if(progressBar && scrollContainer){
                            setProgress(scrollContainer,progressBar,progressPercentage);
                        }
                        if(navItems.length && sections.length){
                            initAnchorNavigation(navItems, sections)
                        }
                    }
                    $('.lwptoc_toggle_label').on("click",function(e){
                        e.preventDefault();
                        let parents = $(this).parents('.lwptoc');
                        if($('.lwptoc_items',parents).is(':hidden')){
                            $('.lwptoc_items',parents).slideDown();
                            $(this).text('Hide')
                        }else{
                            $('.lwptoc_items',parents).slideUp();
                            $(this).text('Show')
                        }
                    })
                    $('.accordion-item:nth-child(1)').addClass('active').siblings().removeClass('active');
                    $('.accordion-item:not(.active) .item-content').slideUp();
                    $('.accordion-item .item-header').on('click',function(){
                        let item = $(this).parents('.accordion-item');
                        let content = $(this).siblings('.item-content');
                        item.removeClass('active');
                        if(content.is(':hidden')){
                            content.slideDown();
                            item.addClass('active').siblings().removeClass('active').find('.item-content').slideUp();
                        }else{
                            content.slideUp()
                        }
                    })
                    if(typeof pageType != 'undefined' && pageType == "ai_blog"){
                        $('link.additional-stylesheet').remove();
                        $('link.additional-fonts').remove();
                        let allsection = document.querySelectorAll('[only_ai_blog]');
                        allsection.forEach((item)=>{
                            if($(item).length && !$(item).attr('data-screen')){
                                $(item).attr('data-screen','screen-small')
                            }
                        })
                    }
                    const $header = document.querySelector('header');
                    window.addEventListener("DOMContentLoaded", function() {
                        const _root = document.documentElement;
                        if($header){
                            let isFullWidth = $header.offsetWidth === document.documentElement.clientWidth;
                            let isFullHeight = $header.offsetHeight === document.documentElement.clientHeight;
                            setTimeout(()=>{
                                let visibleHeight = $('header').height();
                                _root.style.setProperty('--bs-visible-height', visibleHeight + 'px');

                                visibleHeight = getVisibleH(visibleHeight);
                                _root.style.setProperty('--bs-visible-height', visibleHeight + 'px');
                                if((!isFullWidth && Math.abs($header.offsetWidth - document.documentElement.clientWidth) > 2) || (isFullHeight && Math.abs($header.offsetHeight - document.documentElement.clientHeight) < 2)){
                                    visibleHeight = 0;
                                    _root.style.setProperty('--bs-visible-height', '0px');
                                }
                                $('.page-container .page-aside').css('top', visibleHeight + 'px');
                                $('.page-container .page-aside .widget-body').css('--bs-visible-height',visibleHeight + 'px');

                                detectHeaderFixed();
                            },50)
                            window.addEventListener('scroll', function () {
                                let _visibleH = getVisibleHeight($header);
                                _visibleH = getVisibleH(_visibleH);
                                if((!isFullWidth && Math.abs($header.offsetWidth - document.documentElement.clientWidth) > 2) || (isFullHeight && Math.abs($header.offsetHeight - document.documentElement.clientHeight) < 2)){
                                    _visibleH = 0;
                                }
                                if($('header').hasClass('fixed-nav-active')){
                                    _root.style.setProperty('--bs-visible-height', 0 + 'px');
                                }else{
                                    _root.style.setProperty('--bs-visible-height', _visibleH + 'px');
                                }
                                $('.page-container .page-aside').css('top', _visibleH + 'px');
                                $('.page-container .page-aside .widget-body').css('--bs-visible-height',_visibleH + 'px');

                                detectHeaderFixed();
                            })
                        }

                        if(themeColor){
                            let bodyColor = rootStyles.getPropertyValue('--bs-body-color').trim();
                            let bodyBgColor = rootStyles.getPropertyValue('--bs-body-bg').trim();
                            const whiteColors = ['#ffffff', 'white', 'rgb(255,255,255)'];
                            if(bodyColor && whiteColors.includes(bodyColor) && !whiteColors.includes(bodyBgColor)){
                                $('[only_ai_blog] .section-detail-wrap-block .wp-block-heading,[only_ai_blog] .section-detail-wrap-block .widget-container a').css('color','var(--bs-body-color)');
                                $('[only_ai_blog] .author-wrap .post-info a,[only_ai_blog] .lwptoc_item a').css('color','var(--bs-theme-color)');
                                $('[only_ai_blog] .section-aside-wrap-block,[only_ai_blog] .section-detail-wrap-block .wp-block-wrap,[only_ai_blog] .section-detail-wrap-block .tags-wrap,[only_ai_blog] .section-detail-wrap-block .author-wrap,[only_ai_blog] .section-detail-wrap-block .lwptoc').css('background-color','var(--bs-body-bg)');
                                $('[only_ai_blog] .section-aside-wrap-block .progress-tracker .current-progress').css('background-color','var(--bs-theme-color)')
                            }
                        }
                    })
                    function debounce(func, delay) {
                        let timeoutId;
                        return function() {
                            const context = this;
                            const args = arguments;
                            clearTimeout(timeoutId);
                            timeoutId = setTimeout(() => {
                                func.apply(context, args);
                            }, delay);
                        };
                    }
                    function getVisibleH(_visibleH){
                        const isHeaderFixed = window.getComputedStyle($header).position === 'fixed';
                        if (isHeaderFixed) {
                            _visibleH = getVisibleHeight($header);
                        }else{
                            const fixedChildren = Array.from($header.children).filter(child => {
                                return window.getComputedStyle(child).position === 'fixed' && !$(child).hasClass('pop-box') && !$(child).hasClass('aside-sidebar-block');
                            });
                            if(fixedChildren[0]){
                                _visibleH = getVisibleHeight(fixedChildren[0]);
                            }else{
                                _visibleH = 0;
                            }
                        }
                        return _visibleH;
                    }
                    function detectHeaderFixed(){
                        let _header = document.querySelector('header:not(.fixed-nav)');
                        if(_header && $(_header).attr('head-position') != "position-fixed"){
                            let headerStyle = window.getComputedStyle(_header);
                            let isFixed = headerStyle.position === 'fixed';
                            if(isFixed){
                                _header.setAttribute('head-position','position-fixed')
                            }else{
                                const fixedChildren = Array.from(_header.children).filter(child => {
                                    return window.getComputedStyle(child).position === 'fixed' && !$(child).hasClass('pop-box') && !$(child).hasClass('aside-sidebar-block');
                                });
                                if(fixedChildren[0]){
                                    $header.setAttribute('head-position','position-fixed')
                                }
                            }
                        }
                        if($(_header).attr('head-position') == 'position-fixed' && $(_header.parentNode).hasClass('container')){
                            $(_header.parentNode).css('overflow','hidden');
                        }
                    }
                                        window.addEventListener("DOMContentLoaded", function () {
                        let offsetWidth = $('.bar-chart').width().toFixed(0);
                        setTimeout(()=>{
                            $('.bar-chart canvas').css('width', offsetWidth + 'px');
                        },100)
                    })
                    window.addEventListener('resize', function () {
                        let offsetWidth = $('.bar-chart').width().toFixed(0);
                        $('.bar-chart canvas').css('width',offsetWidth+'px');
                    })
                    document.addEventListener('DOMContentLoaded', function() {
                        const canvas = document.querySelector('.bar-chart canvas');
                        if (canvas.nextElementSibling || canvas.previousElementSibling) {
                            const wrapperDiv = document.createElement('span');
                            wrapperDiv.style.display = 'block';
                            wrapperDiv.style.width = '100%';
                            wrapperDiv.style.height = '400px';
                            canvas.style.maxHeight = "100%";

                            canvas.parentNode.insertBefore(wrapperDiv, canvas);
                            wrapperDiv.appendChild(canvas);
                        }
                    });
                                                            document.addEventListener('DOMContentLoaded', function () {
                        const canvas = document.querySelector('.pie-chart canvas');
                        if (canvas.nextElementSibling || canvas.previousElementSibling) {
                            const wrapperDiv = document.createElement('span');
                            wrapperDiv.style.display = 'block';
                            wrapperDiv.style.width = '100%';
                            wrapperDiv.style.height = '400px';
                            canvas.style.maxHeight = "100%";

                            canvas.parentNode.insertBefore(wrapperDiv, canvas);
                            wrapperDiv.appendChild(canvas);
                        }
                    });
                                    