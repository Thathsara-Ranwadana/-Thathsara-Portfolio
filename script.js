//progress bar loading
// ---------- Elements ----------
const fill = document.getElementById("fill");
const percentage = document.getElementById("percentage");
const loader = document.querySelector(".load");
const site = document.getElementById("site");

// only run the loader when its HTML exists, so the rest of the script never breaks
if (fill && percentage && loader && site) {

	// ---------- Settings ----------
	const MIN_LOAD_TIME = 1500;   // minimum time (ms) the loader stays visible
	const startTime = Date.now();

	// ---------- State ----------
	let current = 0;   // value shown on screen
	let target = 0;    // value the bar is moving toward
	let pageLoaded = false;

	// ---------- Trickle up to 90% while loading ----------
	const trickle = setInterval(() => {
		if (target < 90) {
			target += Math.random() * 4;
		}
	}, 150);

	// ---------- Called when the page has fully loaded ----------
	function onPageLoaded() {
		if (pageLoaded) return;
		pageLoaded = true;
		clearInterval(trickle);

		// make sure the loader shows for at least MIN_LOAD_TIME
		const elapsed = Date.now() - startTime;
		const wait = Math.max(0, MIN_LOAD_TIME - elapsed);

		setTimeout(() => {
			target = 100;
		}, wait);
	}

	if (document.readyState === "complete") {
		onPageLoaded();
	} else {
		window.addEventListener("load", onPageLoaded);
	}

	// ---------- Animate the bar and the percentage text ----------
	function animate() {
		current += (target - current) * 0.08;   // easing

		if (target === 100 && current > 99.5) {
			current = 100;
		}

		const value = Math.floor(current);
		fill.style.width = value + "%";
		percentage.textContent = value + "%";

		if (current < 100) {
			requestAnimationFrame(animate);
		} else {
			setTimeout(finish, 400);
		}
	}
	requestAnimationFrame(animate);

	// ---------- Hide loader, show home page ----------
	function finish() {
		// fade the loader out
		loader.style.transition = "opacity 0.6s ease";
		loader.style.opacity = "0";

		setTimeout(() => {
			loader.style.display = "none";

			// show the site, starting transparent so it can fade in
			site.style.opacity = "0";
			site.classList.remove("hidden");

			requestAnimationFrame(() => {
				site.style.opacity = "1";
			});
		}, 600);
	}
}

//scroll behavior
// ---------- Dot navigation ----------
const dots = document.querySelectorAll(".dot");

const sections = [...dots]
	.map(dot => document.querySelector(dot.getAttribute("href")))
	.filter(Boolean);

function setActive(id) {
	dots.forEach(dot => {
		dot.classList.toggle("active", dot.getAttribute("href") === "#" + id);
	});
}

// a section is "active" while it crosses the middle of the screen,
// which works for sections of any height
const observer = new IntersectionObserver((entries) => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			setActive(entry.target.id);
		}
	});
}, {
	rootMargin: "-50% 0px -50% 0px",
	threshold: 0
});

sections.forEach(section => observer.observe(section));

// highlight the first dot before any scrolling happens
if (sections.length) setActive(sections[0].id);

// Clicking a dot or a navbar link scrolls smoothly through CSS
// (scroll-behavior + scroll-padding-top), so no click code is needed.

// keyboard: arrow up / down moves between sections
document.addEventListener("keydown", (e) => {
	if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

	const i = [...dots].findIndex(d => d.classList.contains("active"));
	const next = e.key === "ArrowDown" ? i + 1 : i - 1;

	if (next >= 0 && next < sections.length) {
		e.preventDefault();
		sections[next].scrollIntoView({ behavior: "smooth" });
	}
});

//projects slider
const track = document.querySelector(".track");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const counter = document.getElementById("counter");

if (track && slides.length) {
	let index = 0;

	function showSlide(i) {
		index = (i + slides.length) % slides.length;   // wrap around
		track.style.transform = `translateX(-${index * 100}%)`;
		counter.textContent = `${index + 1} / ${slides.length}`;
	}

	prevBtn.addEventListener("click", () => showSlide(index - 1));
	nextBtn.addEventListener("click", () => showSlide(index + 1));

	// swipe on touch screens
	let startX = 0;
	track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
	track.addEventListener("touchend", e => {
		const diff = e.changedTouches[0].clientX - startX;
		if (Math.abs(diff) > 50) showSlide(diff < 0 ? index + 1 : index - 1);
	});

	showSlide(0);
}

//footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
