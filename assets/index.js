document.addEventListener('DOMContentLoaded', () => {
    const {previousUrl, nextUrl} = getPreviousAndNextUrls();
    const main = document.getElementsByTagName('main')[0];

    loadFontSizePreference(main);
    addFontSizeListener(main);
    addKeyListener(previousUrl, nextUrl, main);
})

function getPreviousAndNextUrls() {
    const previousButton = document.getElementById('previous');
    const nextButton = document.getElementById('next');

    let previousUrl = null;
    if (previousButton) {
        previousUrl = previousButton.href;
    }
    
    let nextUrl = null;
    if (nextButton) {
        nextUrl = nextButton.href;
    }

    return {previousUrl: previousUrl, nextUrl: nextUrl};
}

function loadFontSizePreference(main) {
    const fontSize = parseInt(localStorage.getItem('fontSize'));
    if (fontSize) {
        setFontSize(main, fontSize);
    }
}

function addFontSizeListener(main) {
    const decreaseFontButton = document.getElementById('decrease-font');
    const increaseFontButton = document.getElementById('increase-font');

    decreaseFontButton.addEventListener('click', () => {
        setFontSize(main, 'minus');
    })

    increaseFontButton.addEventListener('click', () => {
        setFontSize(main, 'plus');
    })
}

function addKeyListener(previousUrl, nextUrl, main) {
    document.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey) {
            return;
        }

        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

        if (['ArrowLeft', 'Backspace', 'p'].includes(key) && previousUrl !== null) {
            window.location.href = previousUrl;
        } else if (['ArrowRight', ' ', 'n'].includes(key) && nextUrl !== null) {
            window.location.href = nextUrl;
        } else if (key === 'd') {
            setFontSize(main, 'minus');
        } else if (key === 'i') {
            setFontSize(main, 'plus');
        } else if (key === 'h') {
            window.location.href = document.getElementById('home-link').href;
        } else if (key === 'r') {
            window.location.href = document.getElementById('references-link').href;
        } else if (key === 'c') {
            window.location.href = document.getElementById('contents-link').href;
        }
    })
}

function setFontSize(main, directionOrSize) {
    const currentFontSize = parseInt(getComputedStyle(main)['font-size']);
    let newFontSize = currentFontSize;
    
    if (Number.isInteger(directionOrSize)) {
        newFontSize = directionOrSize;
    } else if (directionOrSize === 'minus') {
        if (currentFontSize > 4) {
            newFontSize -=4;
        }
    } else {
        newFontSize +=4;
    }

    main.style.fontSize = `${newFontSize}px`;
    localStorage.setItem('fontSize', newFontSize);
}

// main credit: https://stackoverflow.com/a/23593099
function formattedDateNow() {
    const dateNow = new Date;
    let month = `${dateNow.getMonth() + 1}`,
        day = `${dateNow.getDate()}`,
        year = `${dateNow.getFullYear()}`;

    if (month.length < 2) {
        month = `0${month}`;        
    }

    if (day.length < 2) {
        day = `0${day}`;
    } 

    return [year, month, day].join('-');
}