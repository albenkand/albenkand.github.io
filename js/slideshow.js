var slideIndex = 1;

function plusSlides(n) {
	showSlides(slideIndex += n);
}

function currentSlide(n) {
	showSlides(slideIndex = n);
}


function showSlides(n) {
	var i;
	var slides = document.getElementsByClassName("mySlide");
	var dots = document.getElementsByClassName("dot");

	/* keep index in bounds*/
	if (n > slides.length) {
		slideIndex = 1;
	}
	if (n < 1) {
		slideIndex = slides.length;
	}

	/* hide all slides */
	for (i = 0; i < slides.length; i++) {
		slides[i].style.display = "none";  
	}

	/* deactivate all dots */
	for (i = 0; i < dots.length; i++) {
		dots[i].className = dots[i].className.replace(" active", "");
		// dots[i].className += " fade";
	}

	/* show chosen slide */
	slides[slideIndex-1].style.display = "block";  
	slides[slideIndex-1].className = slides[slideIndex-1].className.replace("fade", "");  

	/* activate relevant dot */
	dots[slideIndex-1].className += " active";

}


