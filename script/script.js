

document.addEventListener("DOMContentLoaded", function(e){
    
    /* 개인정보 처리방침 , 이용약관*/
    privacyUsePopup();
    /* 헤더 스크롤 */
    headerScrollHandler();
    /* 메인 코스 탭 */
    mainCourseTabHandler();

    /* 스크롤 on*/
    scollHandler();
    scrollMove();
    headerMenu();
})

document.addEventListener("scroll", function(){
    scollHandler();
})
const scrollMove = () => {
    $(".scroll_move").click(function(e){  
        var winWidth = $(window).width();
        if (winWidth >= 1100) {
            var header_height = $('header').outerHeight(true);
        }else{
            var header_height = $('header .menuList.type1').outerHeight(true);
        }
        e.preventDefault();       
        $('html,body').animate({scrollTop:$(this.hash).offset().top - header_height}, 1000);
    });
}

const scollHandler = () => {
    const scroll_y = window.scrollY + (window.innerHeight / 1.5) ;
    const animationContainer = document.querySelectorAll('.ani')
    animationContainer.forEach(element => {
        const itemTop = element.getBoundingClientRect().top + window.scrollY;
        if((scroll_y) > itemTop){
            element.classList.add('on');
        }else{
            element.classList.remove('on');
        }
    });
}

const mainCourseTabHandler = () => {
    $('.main .courseArti .tabDiv .tabList .item').click(function(){
        const tabIndex = $(this).parent('li').index();
        $('.main .courseArti .tabDiv .tabList .item').removeClass('active');
        $('.main .courseArti .tabDiv .tabList').find('li').eq(tabIndex).find('.item').addClass('active');
        $('.main .courseArti .tabDiv .contentList > li').removeClass('active');
        $('.main .courseArti .tabDiv .contentList > li').eq(tabIndex).addClass('active');
    })
}

const headerScrollHandler = () => {
    const header_main = document.querySelector('header');

    document.addEventListener("scroll", function(){
        let scroll_top = window.scrollY;
        if(scroll_top > 0){
            header_main.classList.add("show");
        }else{
            header_main.classList.remove("show");
        }
    })
}

const privacyUsePopup = () => {
    $('.privacyPopupBtn').click(function(e){
        e.preventDefault();
        $('#privacyPopup').addClass('active');
    })
    $('.usePopupBtn').click(function(e){
        e.preventDefault();
        $('#usePopup').addClass('active');
    })
    $('.privacyPopup .contentWrap .titleBox .closeBtn').click(function(){
        $('.privacyPopup').removeClass('active')
    })
    $('.privacyPopup').click(function(){
        $('.privacyPopup').removeClass('active')
    })
    $('.privacyPopup .contentWrap').click(function(e){
        e.stopPropagation()
    })
}

// 애니메이션 효과
const animationOnHandler = () => {
    const countList = document.querySelectorAll('.ani');
    if (countList.length) {
        // Intersection Observer to detect visibility
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('on');
                } else {
                    entry.target.classList.remove('on');
                }
            });
        }, {
            threshold: 0.001 // Adjust threshold as needed
        });
        
        // Observe each .ani element
        countList.forEach(element => observer.observe(element));
    }
}

const headerMenu = () => {
    /* scroll move event */
//scroll move 
$(".scroll_move").click(function(e){  
    var header_height = $('header').outerHeight(true);
    e.preventDefault();       
    $('html,body').animate({scrollTop:$(this.hash).offset().top - header_height}, 100);
});
}
