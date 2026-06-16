let filters = {
    brightness  : {
        
        value   : 100,
        min     : 0,
        max     : 200,
        unit    : "%"
    },

    contrast    : {
        
        value   : 100,
        min     : 0,
        max     : 200,
        unit    : "%"
    },
      
    saturation  : {
        
        value   : 100,
        min     : 0,
        max     : 200,
        unit    : "%"
    },
    
    hueRotation : {

        value   : 0,
        min     : 0,
        max     : 360,
        unit    : "deg"
    },

    blur        : {
        
        value   : 0,
        min     : 0,
        max     : 20,
        unit    : "px"
    },

    grayscale   : {

        value   : 0,
        min     : 0,
        max     : 100,
        unit    : "%" 
    },

    sepia       : {

        value   : 0,
        min     : 0,
        max     : 100,
        unit    : "%"
    },

    opacity     : {

        value   : 100,
        min     : 0,
        max     : 100,
        unit    : "%"
    },

    invert      : {

        value   : 0,
        min     : 0,
        max     : 100,
        unit    : "%"
    },
}

const filtersContainer = document.querySelector(".filter");
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const DownloadButton = document.querySelector("#download-btn");
const resetButton = document.querySelector("#reset-btn");
const canvasCtx = imageCanvas.getContext("2d");
let img = null;
let file = null;


function createFilterElement(name, unit = "%", value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const p = document.createElement("p");
    p.innerText = name 

    const inp   = document.createElement("input");
    inp.type    = "range"  
    inp.value   = value  
    inp.min     = min
    inp.max     = max
    inp.name    = name

    inp.addEventListener("input",(event)=>{
        filters[name].value = inp.value;
        applyFilters();
    })

    div.appendChild(p);
    div.appendChild(inp);

    return div;
}
function createFilter(){
    Object.keys(filters).forEach(key =>{
        const filterElements = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
        
        filtersContainer.appendChild(filterElements)
    })
};
createFilter();

imgInput.addEventListener("change", (event)=>{
    const file = event.target.files[0];
    const canv = document.querySelector("canvas");
    img = new Image();
    const imagePlaceholder = document.querySelector(".placeholder");
    imagePlaceholder.style.display = "none";
    img.src = URL.createObjectURL(file);
    canv.classList.add("active");
    img.onload = ()=>{
        imageCanvas.width = img.width
        imageCanvas.height = img.height

        canvasCtx.drawImage(img, 0 ,0)
    }
})

function applyFilters(){
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `
    canvasCtx.drawImage(img, 0, 0);
}

resetButton.addEventListener('click' , (event)=>{
    filters = {
        brightness  : {
            
            value   : 100,
            min     : 0,
            max     : 200,
            unit    : "%"
        },

        contrast    : {
            
            value   : 100,
            min     : 0,
            max     : 200,
            unit    : "%"
        },
        
        saturation  : {
            
            value   : 100,
            min     : 0,
            max     : 200,
            unit    : "%"
        },
        
        hueRotation : {

            value   : 0,
            min     : 0,
            max     : 360,
            unit    : "deg"
        },

        blur        : {
            
            value   : 0,
            min     : 0,
            max     : 20,
            unit    : "px"
        },

        grayscale   : {

            value   : 0,
            min     : 0,
            max     : 100,
            unit    : "%" 
        },

        sepia       : {

            value   : 0,
            min     : 0,
            max     : 100,
            unit    : "%"
        },

        opacity     : {

            value   : 100,
            min     : 0,
            max     : 100,
            unit    : "%"
        },

        invert      : {

            value   : 0,
            min     : 0,
            max     : 100,
            unit    : "%"
        },
    }
    applyFilters();
    filtersContainer.innerHTML = "";
    createFilter();
});

DownloadButton.addEventListener("click", (event)=>{
    const link = document.createElement("a");
    link.download = "edited-img.png";
    link.href = imageCanvas.toDataURL();
    link.click();
})