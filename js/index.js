var SMOOTH_SCROLL_DURATION_ML = 700;


// When the user scrolls down 20px from the top of the document, show the button
function scrollFunction() {
	if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
		document.getElementById("goTopBtn").style.display = "block";
	} else {
		document.getElementById("goTopBtn").style.display = "none";
	}
}

function myThemer(baseR, baseG, baseB) {
	var BG_STEP = 0.06;
	var MAX_COLOR = 255;
	var BG_BASE_FACTOR = 0.25;
	
	var baseBgR = baseR*BG_BASE_FACTOR, 
		baseBgG = baseG*BG_BASE_FACTOR, 
		baseBgB = baseB*BG_BASE_FACTOR;

	console.log("links color: (" + baseR + ", " + baseG + ", " + baseB + ")");
	console.log("base color: (" + baseBgR + ", " + baseBgG + ", " + baseBgB + ")");

	// set links color
	var $hyperlinks = $("a").not(".navbar a");
	$hyperlinks.css("color", "rgb(" + baseR + "," + baseG + "," + baseB + ")")
	$hyperlinks.hover(function(e) {
	    $(this).css("color",e.type === "mouseenter"? "rgb(130, 130, 130)":"rgb(" + baseR + "," + baseG + "," + baseB + ")") 
	});

	var bgAreas = ["#sectionSlideshow", "#sectionAlphaStrike", "#sectionDestroid", "#sectionDB_Updater", "#sectionFindeal"];

	for (var i = 0 ; i < bgAreas.length ; i++ ) {
		var currAreaId = bgAreas[i];

		// calculate colors
		var r = baseBgR + i*BG_STEP*(MAX_COLOR - baseBgR),
			g = baseBgG + i*BG_STEP*(MAX_COLOR - baseBgG),
			b = baseBgB + i*BG_STEP*(MAX_COLOR - baseBgB);

		$(currAreaId).css("background-color", "rgb(" + r + "," + g + "," + b + ")");

	}


	// text selection color
	// $('<style> \
	//     p::selection { \
 //        	background-color: #000; \
 //        } \
	//     </style>').insertAfter('body');

}


$(document).ready(function(){

	// set theme colors
	// myThemer(243, 41, 120);
	myThemer(69, 187, 247);

	// set top navigation bar text color
	$(".navbarText").css("color","rgb(230, 230, 230)");

	// Add smooth scrolling to all links
	$("a").on('click', function(event) {
		// Make sure this.hash has a value before overriding default behavior
		if (this.hash !== "") {
			event.preventDefault();
			var hash = this.hash;

			$('html, body').animate({
				scrollTop: $(hash).offset().top
			}, SMOOTH_SCROLL_DURATION_ML, function(){
				// Add hash (#) to URL when done scrolling (default click behavior)
				window.location.hash = hash;
			});
		}
	});


	// When the user scrolls down 20px from the top of the document, show the button
	window.onscroll = function() {
		scrollFunction()
	};

	// set slide show
	showSlides(slideIndex);

	// video's play / pause button event listener
	$("video").click(function() {
		var $playBtn = $(this).siblings(".videoPlayPauseBtn");

		// is the slide text overlays the slide
		var $slideTextArea = $(this).closest(".mySlide").find(".transparentTextContent");
		var isSlideTextOverlay = ( "absolute" == $slideTextArea.css("position") );

		// get the button's video element
		vidElem = $(this).get(0);

		// play / pause on click
	    if (vidElem.paused)  {
	        vidElem.play(); 
	    	$playBtn.hide();

			// hide the text on the slide above the video
			if (isSlideTextOverlay) {
				$slideTextArea.slideUp('fast');
			}
	    } else {
	        vidElem.pause();		
	    	$playBtn.show();

			// reshow the text on the slide above the video
			if (isSlideTextOverlay) {
				$slideTextArea.slideDown();
			}
	    }

	});


	// Galleries configuration
	$(".galleryContainer").each(function() {
		var galleryHtml = '';

		var picsStr = $(this).attr("pics");
		var picsArr = picsStr.split(";");

		galleryHtml += '<!-- Main slide --> 														\
						<div class="gallerySlide"> 													\
							<img class="gallerySlideImage previewable" src="' + picsArr[0] + '"> 	\
						</div> 																		\
																									\
						<div class="gallerySeperator"></div> 										\
																									\
						<!-- Gallery row --> 														\
						<div class="galleryRow"> 													';

		// add thumbnails
		for (var i = 0 ; i < picsArr.length ; i++) {
			// console.log(i + ": " + picsArr[i]);
			galleryHtml += '<div class="galleryColumn"> 											\
								<img class="galleryDemo galleryCursor' + (i==0? ' galleryActive' : '') + '" src="' + picsArr[i] + '"> 	\
							</div>';

		}

		galleryHtml += '</div>';

		// add html to gallery container
		$(this).html(galleryHtml);

	});
	

	// Change main slide pic when clicking on a gallery thumbnail
	$(".galleryDemo").click(function() { 
		var newImgSrc = $(this).attr("src");
		
		// set the new active thumbnail
		var $thumbsCont = $(this).parent().parent();
		$thumbsCont.find(".galleryDemo").removeClass("galleryActive");
		$(this).addClass("galleryActive");

		// set the new main slide
		var $gallerySlide = $thumbsCont.siblings(".gallerySlide");
		$gallerySlide.children("img").attr("src", newImgSrc);

	});

	// set current year in copyrights
	var currYear = (new Date()).getFullYear();
	$("#copyrightsYear").html(currYear);


	// Image preview modal
	var $modal = $("#myModal");
	var $modalImg = $("#modal-image");

	$(".previewable").click(function(){
		$modal.css("display", "block");
		$modalImg.attr("src", this.src);
	});

	// do not close the modal when clicking on the modal's image
	$modalImg.click(function( event ) {
		event.stopPropagation();
	});

	// When the user clicks on (x) or background, close the modal
	$(".modal, .modal-close").click(function() { 
		$modal.css("display", "none");
	});

});


