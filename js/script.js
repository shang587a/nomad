const filterToggle = document.getElementById('open-close-filter');
const filterDrop = document.querySelector('.filter-drop');
const viewCity = document.querySelector('.view-city');
const headerOfViewCity = document.querySelector('.header-of-view-city');
const listAllCity = document.querySelector('.list-all-city');

// Move filter-drop to body level, move to left side
document.body.insertBefore(filterDrop, document.body.firstChild);

// When filter opens, push all page content to the right
const pageContent = document.querySelector('body > *:not(.filter-drop)');

filterToggle.addEventListener('change', function() {
    if (this.checked) {
        filterDrop.style.display = 'block';
        document.body.style.marginLeft = '500px';
        document.querySelector('.top').style.display = 'none';
    } else {
        filterDrop.style.display = 'none';
        document.body.style.marginLeft = '0';
        document.querySelector('.top').style.display = 'none';
    }
});

// Display none footer
document.querySelector('.footer-close').addEventListener('click', function() {
    document.querySelector('.footer').style.display = 'none';
});

//Click somewhere to disappear ad
document.addEventListener('click', function(e) {
    if (!document.querySelector('.ad-wrapper').contains(e.target)) {
        document.querySelector('.ad-wrapper').style.display = 'none';
        document.querySelector('.overlay').style.display = 'none';
    }
});
