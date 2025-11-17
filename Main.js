$(document).ready(function () {
	console.clear();

	// Animation----------------------------------------------------------------------------------------------------
	const { gsap } = window;

	// content.card1------------------------------------------------
	const buttons = {
		prev: document.querySelector(".btn--left"),
		next: document.querySelector(".btn--right"),
	};

	const cardsContainerEl = document.querySelector(".cards__wrapper");
	const appBgContainerEl = document.querySelector(".app__bg");

	const cardInfosContainerEl = document.querySelector(".info__wrapper");

	buttons.next.addEventListener("click", () => swapCards("right"));

	buttons.prev.addEventListener("click", () => swapCards("left"));

	// SwapCards----------------
	function swapCards(direction) {
		const currentCardEl = cardsContainerEl.querySelector(".current--card");
		const previousCardEl = cardsContainerEl.querySelector(".previous--card");
		const nextCardEl = cardsContainerEl.querySelector(".next--card");
	
		const currentBgImageEl = appBgContainerEl.querySelector(".current--image");
		const previousBgImageEl = appBgContainerEl.querySelector(".previous--image");
		const nextBgImageEl = appBgContainerEl.querySelector(".next--image");
	
		changeInfo(direction);
		swapCardsClass();
	
		removeCardEvents(currentCardEl);
	
		function swapCardsClass() {
			currentCardEl.classList.remove("current--card");
			previousCardEl.classList.remove("previous--card");
			nextCardEl.classList.remove("next--card");
	
			currentBgImageEl.classList.remove("current--image");
			previousBgImageEl.classList.remove("previous--image");
			nextBgImageEl.classList.remove("next--image");
	
			currentCardEl.style.zIndex = "60";
			currentBgImageEl.style.zIndex = "-2";
	
			if (direction === "right") {
				previousCardEl.style.zIndex = "20";
				nextCardEl.style.zIndex = "30";
	
				nextBgImageEl.style.zIndex = "-1";
	
				currentCardEl.classList.add("previous--card");
				previousCardEl.classList.add("next--card");
				nextCardEl.classList.add("current--card");
	
				currentBgImageEl.classList.add("previous--image");
				previousBgImageEl.classList.add("next--image");
				nextBgImageEl.classList.add("current--image");
			} else if (direction === "left") {
				previousCardEl.style.zIndex = "30";
				nextCardEl.style.zIndex = "20";
	
				previousBgImageEl.style.zIndex = "-1";
	
				currentCardEl.classList.add("next--card");
				previousCardEl.classList.add("current--card");
				nextCardEl.classList.add("previous--card");
	
				currentBgImageEl.classList.add("next--image");
				previousBgImageEl.classList.add("current--image");
				nextBgImageEl.classList.add("previous--image");
			}
		}
	}
	// ChangeInfo----------------
	function changeInfo(direction) {
		let currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
		let previousInfoEl = cardInfosContainerEl.querySelector(".previous--info");
		let nextInfoEl = cardInfosContainerEl.querySelector(".next--info");

		gsap.timeline()
			.to([buttons.prev, buttons.next], {
				duration: 0.2,
				opacity: 0.5,
				pointerEvents: "none",
				}
			)
			.to(
				currentInfoEl.querySelectorAll(".text"),
				{
					duration: 0.4,
					stagger: 0.1, //한 글자씩 차례대로 올라가는 텍스트효과
					translateY: "-120px",
					opacity: 0,
				},
				"-="
			)
			.call(() => { //화살표 함수: function(){sw.....} 축약한 것
				swapInfosClass(direction);
			})
			.call(() => initCardEvents())
			.fromTo(
				direction === "right"
				? nextInfoEl.querySelectorAll(".text")
				: previousInfoEl.querySelectorAll(".text"),
				{
					opacity: 0,
					translateY: "40px",
				},
				{
					duration: 0.4,
					stagger: 0.1,
					translateY: "0px",
					opacity: 1,
				}
			)
			.to([buttons.prev, buttons.next], {
			duration: 0.2,
			opacity: 1,
			pointerEvents: "all",
		});

		function swapInfosClass() {
			currentInfoEl.classList.remove("current--info");
			previousInfoEl.classList.remove("previous--info");
			nextInfoEl.classList.remove("next--info");

			if (direction === "right") {
				currentInfoEl.classList.add("previous--info");
				nextInfoEl.classList.add("current--info");
				previousInfoEl.classList.add("next--info");
			} else if (direction === "left") {
				currentInfoEl.classList.add("next--info");
				nextInfoEl.classList.add("previous--info");
				previousInfoEl.classList.add("current--info");
			}
		}
	}

	// Current Card Animation----------------
	function updateCard(e) {
		const card = e.currentTarget; //urrentTarget은 이벤트가 부착된 부모의 위치를 반환한다.
		const box = card.getBoundingClientRect(); //HTML 요소(Element)의 크기와 현재 뷰포트에서의 요소의 상대적인 위치 정보를 반환합니다.
		const centerPosition = { // 참고: https://usingu.co.kr/frontend/javascript/%EC%9A%94%EC%86%8C%EC%9D%98-%EC%9C%84%EC%B9%98-%EC%A0%95%EB%B3%B4-%ED%99%95%EC%9D%B8-getboundingclientrect-offsettop/
			x: box.left + box.width / 2,
			y: box.top + box.height / 2,
		};
		let angle = Math.atan2(e.pageX - centerPosition.x, 0) * (35 / Math.PI); //Math.atan2()메서드는 양의 x축과 (0, 0)에서 점 (x, y)까지의 선 사이의 평면 각도(라디안)를 반환합니다 Math.atan2(y, x).
		gsap.set(card, {
			"--current-card-rotation-offset": `${angle}deg`, // 마우스 움직임에 따라 카드 각도 바꾸기
		});
		const currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
		gsap.set(currentInfoEl, {
			rotateY: `${angle}deg`,
		});
	}

	function resetCardTransforms(e) {
		const card = e.currentTarget;
		const currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
		gsap.set(card, {
			"--current-card-rotation-offset": 0,
		});
		gsap.set(currentInfoEl, {
			rotateY: 0,
		});
	}

	function initCardEvents() {
		const currentCardEl = cardsContainerEl.querySelector(".current--card");
		currentCardEl.addEventListener("pointermove", updateCard); //addEventListener()는 document의 특정요소(Id,class,tag 등등..) event(ex - click하면 함수를 실행하라, 마우스를 올리면 함수를 실행하라 등등.. )를 등록할 때 사용합니다.
		currentCardEl.addEventListener("pointerout", (e) => {
			resetCardTransforms(e);
		});
	}

	

	function removeCardEvents(card) {
		card.removeEventListener("pointermove", updateCard);
	}

	// Init Animation----------------
	function init() {

		let tl = gsap.timeline();

		tl.to(cardsContainerEl.children, {
				delay: 0,
				duration: 0.5,
				stagger: {
					ease: "power4.inOut", //애니메이션의 시작 시간을 배분하는 용이성, 기본: ."power2""none"
					from: "right",
					amount: 0.1,
				},
				"--card-translateY-offset": "0%",
			})
			.to(cardInfosContainerEl.querySelector(".current--info").querySelectorAll(".text"), {
				delay: 0.3,
				duration: 0.5,
				stagger: 0.1,
				opacity: 1,
				translateY: 0,
			})
			.to([buttons.prev, buttons.next],
				{
					duration: 0.4,
					opacity: 1,
					pointerEvents: "all",
				},
				"-=0.4"
			);
	}

	// Init Wait Images----------------
	const waitForImages = () => {
		gsap.set(cardsContainerEl.children, {
			"--card-translateY-offset": "10vh",
		});
		gsap.set(cardInfosContainerEl.querySelector(".current--info").querySelectorAll(".text"), {
			translateY: "10px",
			opacity: 0,
		});
		gsap.set([buttons.prev, buttons.next], {
			pointerEvents: "none",
			opacity: "0",
		});
		init();
	};

	//wheel-------------------------------------------------------------------------------------

    window.addEventListener("wheel", function(e){
        e.preventDefault();
    },{passive: false});
    
    var $html = $("html");

    var page = 1;

    var lastPage = $(".content").length;

    $html.animate({scrollTop:0},10);

    $(window).on("wheel", function(e){

        if($html.is(":animated")) return;
    
        if(e.originalEvent.deltaY > 0){
            if(page== lastPage) return;
    
            page++;
        }else if(e.originalEvent.deltaY < 0){
            if(page == 1) return;
    
            page--;
        }
        var posTop = (page-1) * $(window).height();
		console.log($(window).height(), posTop, page);
    
        $html.animate({scrollTop : posTop});
    });

    $(".scroll_move").click(function(event) {
        console.log(".scroll_move");
        event.preventDefault();
        $('html,body').animate({scrollTop:$(this.hash).offset().top}, 500);
    });

	

	// content.others------------------------------------------------

	// 클래스가 "scroll_on"인 모든 요소를 선택합니다.
    const $counters = $(".scroll_on");
    
    // 노출 비율(%)과 애니메이션 반복 여부(true/false)를 설정합니다.
    const exposurePercentage = 100; // ex) 스크롤 했을 때 $counters 컨텐츠가 화면에 100% 노출되면 숫자가 올라갑니다.
    const loop = true; // 애니메이션 반복 여부를 설정합니다. (true로 설정할 경우, 요소가 화면에서 사라질 때 다시 숨겨집니다.)

    // 윈도우의 스크롤 이벤트를 모니터링합니다.
    $(window).on('scroll', function() {
        // 각 "contents" 클래스를 가진 요소에 대해 반복합니다.
        $counters.each(function() {
            const $el = $(this);
    
            // 요소의 위치 정보를 가져옵니다.
            const rect = $el[0].getBoundingClientRect();
            const winHeight = window.innerHeight; // 현재 브라우저 창의 높이
            const contentHeight =  rect.bottom - rect.top; // 요소의 높이
            
            // 요소가 화면에 특정 비율만큼 노출될 때 처리합니다.
            if (rect.top <= winHeight - (contentHeight * exposurePercentage / 100) && rect.bottom >= (contentHeight * exposurePercentage / 100)) {
				$el.addClass('active');
				if(page == 2) {
					waitForImages();
				}
            }
            // 요소가 화면에서 완전히 사라졌을 때 처리합니다.
            if (loop && (rect.bottom <= 0 || rect.top >= window.innerHeight)) {
                $el.removeClass('active');
            }
        });
    }).scroll();
	

})
