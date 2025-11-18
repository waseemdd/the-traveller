window.addEventListener('load', function() {
    /*nav fixed*/
    var _navOffset = document.getElementById('tour-nav').getBoundingClientRect().top,
        _gotoTop = (window.pageYOffset !== undefined) ? window.pageYOffset : (document.documentElement || document.body.parentNode || document.body).scrollTop;

    function gotoScroll() {
        if (window.matchMedia('( max-width: 991px )').matches) {
            return;
        }

        var tourSection = document.getElementsByClassName('tour-section'),
            zlen = tourSection.length,
            z;

        for (z = 0; z < zlen; z++) {
            if (tourSection[z].getBoundingClientRect().top - 0 - 55 <= 0) {
                var tourActive = document.querySelector('.tour-nav a.active');

                if ('undefined' != typeof tourActive && null != tourActive) {
                    document.querySelector('.tour-nav a.active').classList.remove('active');
                }
                document.getElementsByClassName('tour-nav-item')[z].classList.add('active');
            }
        }
    }  


    /*GET TOUR TITLE && TOUR URL FOR CONTACT FORM 7*/
    (function getTourContent() {
        var tourTitle = document.getElementsByClassName('tour-title')[0].innerHTML,
            tourUrl = window.location.href,
            inputTourTitle = document.getElementById('ct7-tour-name'),
            inputTourUrl = document.getElementById('ct7-tour-url');
        if (!inputTourUrl || !inputTourTitle || !tourTitle || !tourUrl) return;

        inputTourTitle.setAttribute('value', tourTitle);
        inputTourUrl.setAttribute('value', tourUrl);
    })();
});
document.addEventListener('DOMContentLoaded', function() {
    var _item = document.getElementsByClassName('tour-acc-item'),
        _head = document.getElementsByClassName('tour-acc-head');

    function accordion() {
        var _class = this.parentNode.className;
        for (var x = 0; x < _item.length; x++) {
            _item[x].className = 'tour-acc-item close1';
        }
        if ('tour-acc-item close1' == _class) {
            this.parentNode.className = 'tour-acc-item open1';
        }
    }
    for (var i = 0; i < _head.length; i++) {
        _head[i].addEventListener('click', accordion, false);
    }
	
	
	
	
	
	$("#btnExpandAll").click(function(){
		$("#itinerary").children(".tour-accordion").children(".tour-acc-item").removeClass("close1");
		$("#itinerary").children(".tour-accordion").children(".tour-acc-item").addClass("open1");
		$(this).hide();
		$("#btnCollapseAll").show();
	});
	$("#btnCollapseAll").click(function(){
		$("#itinerary").children(".tour-accordion").children(".tour-acc-item").removeClass("open1");
		$("#itinerary").children(".tour-accordion").children(".tour-acc-item").addClass("close1");
		$(this).hide();
				$("#btnExpandAll").show();
	});
});

