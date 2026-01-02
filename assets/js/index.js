// Variables
const links = document.querySelectorAll("nav .nav-link");
const sections = document.querySelectorAll(".app-section");
const toggleSidebar = document.getElementById("sidebar-toggle");
const sidebar = document.getElementById("sidebar");
const overlaySidebar = document.getElementById("sidebar-overlay");
const loadDateBtn = document.getElementById("load-date-btn");
const todayApodBtn = document.getElementById("today-apod-btn");
const apodDateInput = document.getElementById("apod-date-input");
// Add Active Style on link and show section
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", (e) => {
    e.preventDefault();
    sections.forEach((s) => s.classList.add("hidden"));
    links.forEach((l) => l.classList.remove("bg-blue-500/10", "text-blue-400"));

    sections.forEach((section) => {
      if (links[i].getAttribute("data-section") == section.getAttribute("id")) {
        section.classList.remove("hidden");
        links[i].classList.add("bg-blue-500/10", "text-blue-400");
      }
    });
  });
}

// toggle Sidebar in mobile
toggleSidebar.addEventListener("click", () => {
  sidebar.classList.toggle("sidebar-open");
  overlaySidebar.classList.toggle("sidebar-overlay");
});
// close sidebar onclick outSide
overlaySidebar.addEventListener("click", (e) => {
  if (e.target.classList.contains("sidebar-overlay")) {
    sidebar.classList.remove("sidebar-open");
    overlaySidebar.classList.remove("sidebar-overlay");
  }
});

// get today info
function getData(url) {
  // variable
  const apodImage = document.getElementById("apod-image");
  const apodLoading = document.getElementById("apod-loading");
  const apodDate = document.getElementById("apod-date");
  const apodContainer = document.getElementById("apodContainer");
  const imageDetails = document.getElementById("imageDetails");
  const btnViewFullImage = document.getElementById("btnViewFullImage");
  // This for user experience
  apodContainer.innerHTML = "loading....";
  imageDetails.innerHTML = "loading....";
  apodDate.innerHTML = "loading....";

  apodLoading.classList.remove("hidden");
  apodImage.classList.add("hidden");

  // Get date in this day
  fetch(url)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      apodImage.setAttribute("src", data.hdurl);
      apodDate.innerHTML = `Astronomy Picture of the Day - ${new Date(
        data.date
      ).toLocaleDateString("en-us", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })}`;
      apodDateInput.setAttribute("value", data.date);
      apodDateInput.nextElementSibling.innerHTML = new Date(
        data.date
      ).toLocaleDateString("en-us", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      apodContainer.innerHTML = `
          <h3
                  id="apod-title"
                  class="text-lg md:text-2xl font-semibold mb-3 md:mb-4"
                >
                  ${data.title}
                </h3>
                <div
                  class="flex items-center space-x-4 mb-4 text-sm text-slate-400"
                >
                  <span id="apod-date-detail"
                    ><i class="far fa-calendar mr-2"></i>${data.date}</span
                  >
                </div>
                <p
                  id="apod-explanation"
                  class="text-slate-300 leading-relaxed mb-4"
                >
                ${data.explanation}
                </p>
                <div
                  id="apod-copyright"
                  class="text-xs text-slate-400 italic mb-4"
                >
                  &copy; NASA/JPL
                </div>
                `;

      imageDetails.innerHTML = `
        <h4 class="font-semibold mb-3 flex items-center">
                  <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                  Image Details
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${data.date}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">${data.media_type}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>
                </div>
                `;
      btnViewFullImage.addEventListener("click", () => {
        window.open(data.url, "_blank");
      });
    })
    .catch((error) => {
      console.error("Error:", error);
    })
    .finally(() => {
      apodLoading.classList.add("hidden");
      apodImage.classList.remove("hidden");
    });
}
getData(
  "https://api.nasa.gov/planetary/apod?api_key=4r5vDvtk2WMPtgOtzswtazHAsoOl4Gp1d1v9vzxj"
);
apodDateInput.addEventListener("change", (e) => {
  const date = new Date(e.target.value).toLocaleDateString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  e.target.nextElementSibling.innerHTML = date;
});

loadDateBtn.addEventListener("click", () => {
  const date = apodDateInput.value;

  getData(
    `https://api.nasa.gov/planetary/apod?api_key=4r5vDvtk2WMPtgOtzswtazHAsoOl4Gp1d1v9vzxj&date=${date}`
  );
});

todayApodBtn.addEventListener("click", () => {
  getData(
    `https://api.nasa.gov/planetary/apod?api_key=4r5vDvtk2WMPtgOtzswtazHAsoOl4Gp1d1v9vzxj`
  );
});

// get Launches
getLaunches();

function getLaunches() {
  const launchesGrid = document.getElementById("launches-grid");
  launchesGrid.innerHTML = "";
  fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?format=json&limit=12"
  )
    .then((res) => res.json())
    .then((data) => {
      data.results.forEach((item) => {
        launchesGrid.innerHTML += `
            <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative overflow-hidden h-48 bg-slate-900/50 flex items-center justify-center"
              >
           
                  <img
                    src="${item.image.image_url}"
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                  />   

                  <div class="hidden w-full h-full items-center justify-center">
                    <i class="fas fa-space-shuttle text-5xl text-slate-700"></i>
                  </div>

              <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                     ${item.name.split(" ", 3).join(" ")}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${item.launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">Mar 15, 2024</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">23:00 UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      item.rocket.configuration.name
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      item.pad.location.name
                    }</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
        `;
      });
    });
}

function getPlanets() {
  const planetsGrid = document.getElementById("planets-grid");
  planetsGrid.innerHTML = "";
  fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
    .then((res) => res.json())
    .then((data) => {
      data.bodies.forEach((item) => {
        planetsGrid.innerHTML += `
        <div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="mercury"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${item.image}"
                  alt="Mercury"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${
                item.englishName
              }</h4>
              <p class="text-xs text-slate-400 text-center">${(
                item.semimajorAxis / 149597870
              ).toFixed(2)}</p>
            </div>
        `;
      });

      const earth = data.bodies.find((i) => i.englishName == "Earth");
      console.log(earth);

      document
        .getElementById("planet-detail-image")
        .getAttribute("src", earth.image);
      document.getElementById("planet-detail-name").innerHTML =
        earth.englishName;
      document.getElementById("planet-detail-description").innerHTML =
        earth.description;
      document.getElementById("planet-info").innerHTML = `
        <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p
                    id="planet-distance"
                    class="text-sm md:text-lg font-semibold"
                  >
                    ${earth.semimajorAxis} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p id="planet-radius" class="text-lg font-semibold">
                    ${earth.meanRadius} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p id="planet-mass" class="text-lg font-semibold">
                    ${earth.mass.massValue} × 10^${earth.mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p id="planet-density" class="text-lg font-semibold">
                    5.51 g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p id="planet-orbital-period" class="text-lg font-semibold">
                    ${earth.sideralOrbit} days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p id="planet-rotation" class="text-lg font-semibold">
                    ${Math.round(earth.sideralRotation)} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p id="planet-moons" class="text-lg font-semibold">${
                    earth.moons.length
                  }</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p id="planet-gravity" class="text-lg font-semibold">
                    9.8 m/s²
                  </p>
                </div>
        `;
    });
}

getPlanets();
