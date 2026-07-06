// 1. State Management
class AppState {
    constructor() {
        this.selectedCountryCode = '';
        this.selectedCountryName = '';
        this.selectedCountryFlag = '';
        this.selectedCity = '';
        this.selectedYear = '2026';
    }
    
    updateSelection(code, name, flag, city, year) {
        this.selectedCountryCode = code;
        this.selectedCountryName = name;
        this.selectedCountryFlag = flag;
        this.selectedCity = city;
        this.selectedYear = year;
    }
}

// 2. API Service
class ApiService {
    async getCountries() {
        try {
            const response = await fetch('https://restcountries.com/v3.1/all');
            if (!response.ok) throw new Error('API Error');
            const data = await response.json();
            if (!data || data.length === 0) throw new Error('Empty API Data');
            return data;
        } catch (error) {
            console.log("API rate limited! Using Super Fallback Data...");
            return [
                {
                    cca2: 'EG', name: { common: 'Egypt', official: 'Arab Republic of Egypt' },
                    flags: { png: 'https://flagcdn.com/w80/eg.png' },
                    capital: ['Cairo'], population: 102334403, area: 1002450, region: 'Africa',
                    idd: { root: '+2', suffixes: ['0'] }, car: { side: 'right' }, startOfWeek: 'sunday',
                    currencies: { EGP: { name: 'Egyptian pound', symbol: '£' } },
                    languages: { ara: 'Arabic' }, borders: ['ISR', 'LBY', 'SDN']
                },
                {
                    cca2: 'SA', name: { common: 'Saudi Arabia', official: 'Kingdom of Saudi Arabia' },
                    flags: { png: 'https://flagcdn.com/w80/sa.png' },
                    capital: ['Riyadh'], population: 34813867, area: 2149690, region: 'Asia',
                    idd: { root: '+9', suffixes: ['66'] }, car: { side: 'right' }, startOfWeek: 'sunday',
                    currencies: { SAR: { name: 'Saudi riyal', symbol: 'ر.س' } },
                    languages: { ara: 'Arabic' }, borders: ['IRQ', 'JOR', 'KWT', 'OMN', 'QAT', 'ARE', 'YEM']
                },
                {
                    cca2: 'AE', name: { common: 'United Arab Emirates', official: 'United Arab Emirates' },
                    flags: { png: 'https://flagcdn.com/w80/ae.png' },
                    capital: ['Abu Dhabi'], population: 9890400, area: 83600, region: 'Asia',
                    idd: { root: '+9', suffixes: ['71'] }, car: { side: 'right' }, startOfWeek: 'sunday',
                    currencies: { AED: { name: 'United Arab Emirates dirham', symbol: 'د.إ' } },
                    languages: { ara: 'Arabic' }, borders: ['OMN', 'SAU']
                },
                {
                    cca2: 'FR', name: { common: 'France', official: 'French Republic' },
                    flags: { png: 'https://flagcdn.com/w80/fr.png' },
                    capital: ['Paris'], population: 67391582, area: 551695, region: 'Europe',
                    idd: { root: '+3', suffixes: ['3'] }, car: { side: 'right' }, startOfWeek: 'monday',
                    currencies: { EUR: { name: 'Euro', symbol: '€' } },
                    languages: { fra: 'French' }, borders: ['AND', 'BEL', 'DEU', 'ITA', 'LUX', 'MCO', 'ESP', 'CHE']
                },
                {
                    cca2: 'US', name: { common: 'United States', official: 'United States of America' },
                    flags: { png: 'https://flagcdn.com/w80/us.png' },
                    capital: ['Washington, D.C.'], population: 329484123, area: 9372610, region: 'Americas',
                    idd: { root: '+1', suffixes: [''] }, car: { side: 'right' }, startOfWeek: 'sunday',
                    currencies: { USD: { name: 'United States dollar', symbol: '$' } },
                    languages: { eng: 'English' }, borders: ['CAN', 'MEX']
                },
                {
                    cca2: 'GB', name: { common: 'United Kingdom', official: 'United Kingdom' },
                    flags: { png: 'https://flagcdn.com/w80/gb.png' },
                    capital: ['London'], population: 67215293, area: 242900, region: 'Europe',
                    idd: { root: '+4', suffixes: ['4'] }, car: { side: 'left' }, startOfWeek: 'monday',
                    currencies: { GBP: { name: 'British pound', symbol: '£' } },
                    languages: { eng: 'English' }, borders: ['IRL']
                },
                {
                    cca2: 'IT', name: { common: 'Italy', official: 'Italian Republic' },
                    flags: { png: 'https://flagcdn.com/w80/it.png' },
                    capital: ['Rome'], population: 59554023, area: 301336, region: 'Europe',
                    idd: { root: '+3', suffixes: ['9'] }, car: { side: 'right' }, startOfWeek: 'monday',
                    currencies: { EUR: { name: 'Euro', symbol: '€' } },
                    languages: { ita: 'Italian' }, borders: ['AUT', 'FRA', 'SMR', 'SVN', 'CHE', 'VAT']
                },
                {
                    cca2: 'TR', name: { common: 'Turkey', official: 'Republic of Turkey' },
                    flags: { png: 'https://flagcdn.com/w80/tr.png' },
                    capital: ['Ankara'], population: 84339067, area: 783562, region: 'Asia',
                    idd: { root: '+9', suffixes: ['0'] }, car: { side: 'right' }, startOfWeek: 'monday',
                    currencies: { TRY: { name: 'Turkish lira', symbol: '₺' } },
                    languages: { tur: 'Turkish' }, borders: ['ARM', 'AZE', 'BGR', 'GEO', 'GRC', 'IRN', 'IRQ', 'SYR']
                },
                {
                    cca2: 'MA', name: { common: 'Morocco', official: 'Kingdom of Morocco' },
                    flags: { png: 'https://flagcdn.com/w80/ma.png' },
                    capital: ['Rabat'], population: 36910558, area: 446550, region: 'Africa',
                    idd: { root: '+2', suffixes: ['12'] }, car: { side: 'right' }, startOfWeek: 'monday',
                    currencies: { MAD: { name: 'Moroccan dirham', symbol: 'د.م.' } },
                    languages: { ara: 'Arabic' }, borders: ['DZA', 'ESH', 'ESP']
                }
            ];
        }
    }
}

// 3. Storage Service 
class PlanStorage {
    static getPlans() {
        return JSON.parse(localStorage.getItem('wanderlust_plans')) || [];
    }

    static savePlan(plan) {
        const plans = this.getPlans();
        if (!plans.some(p => p.id === plan.id)) {
            plans.push(plan);
            localStorage.setItem('wanderlust_plans', JSON.stringify(plans));
            return true;
        }
        return false;
    }

    static removePlan(id) {
        let plans = this.getPlans();
        plans = plans.filter(p => p.id !== id);
        localStorage.setItem('wanderlust_plans', JSON.stringify(plans));
    }

    static clearAll() {
        localStorage.removeItem('wanderlust_plans');
    }
}

// 4. Router
class Router {
    constructor() {
        this.links = document.querySelectorAll('.nav-item');
        this.views = document.querySelectorAll('.view');
        this.pageTitle = document.getElementById('page-title');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const navItem = e.target.closest('.nav-item'); 
                if(navItem) {
                    const viewName = navItem.getAttribute('data-view');
                    this.navigate(viewName);
                }
            });
        });

        document.body.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (btn && (btn.textContent.includes('Go to Dashboard') || btn.textContent.includes('Start Exploring') || btn.id === 'start-exploring-btn')) {
                e.preventDefault();
                this.navigate('dashboard');
            }
        });

        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.view) this.showView(e.state.view);
        });

        const currentPath = window.location.pathname.replace('/', '') || 'dashboard';
        this.showView(currentPath);
    }

    navigate(viewName) {
        window.history.pushState({ view: viewName }, '', `/${viewName}`);
        this.showView(viewName);
    }

    showView(viewName) {
        const targetView = document.getElementById(`${viewName}-view`);
        const targetLink = document.querySelector(`[data-view="${viewName}"]`);

        if (!targetView) return;

        this.views.forEach(view => view.classList.remove('active'));
        this.links.forEach(link => link.classList.remove('active'));

        targetView.classList.add('active');
        if (targetLink) targetLink.classList.add('active');

        const formattedTitle = viewName.charAt(0).toUpperCase() + viewName.slice(1).replace('-', ' ');
        if (this.pageTitle) this.pageTitle.textContent = formattedTitle;
    }
}

// 5. Dashboard View
class DashboardView {
    constructor(state, api) {
        this.state = state;
        this.api = api;
        this.currentPlanFilter = 'all'; 
        
        this.countryTrigger = document.getElementById('country-trigger');
        this.countryDropdown = document.getElementById('country-dropdown');
        this.countryOptions = document.getElementById('country-options');
        this.countrySearch = document.getElementById('country-search');
        this.triggerText = document.getElementById('trigger-text');
        this.triggerFlag = document.getElementById('trigger-flag');

        this.cityTrigger = document.getElementById('city-trigger');
        this.cityDropdown = document.getElementById('city-dropdown');
        this.cityOptions = document.getElementById('city-options');
        this.cityTriggerText = document.getElementById('city-trigger-text');

        this.yearTrigger = document.getElementById('year-trigger');
        this.yearDropdown = document.getElementById('year-dropdown');
        this.yearOptionsList = document.querySelectorAll('#year-options .simple-select-option');
        this.yearTriggerText = document.getElementById('year-trigger-text');

        this.exploreBtn = document.getElementById('global-search-btn');
        this.clearBtn = document.getElementById('clear-selection-btn');
        this.selectedDestBox = document.getElementById('selected-destination');
        this.countryInfoBox = document.getElementById('dashboard-country-info-section');
        
        this.countriesData = [];
        this.selectedCountryCode = '';
        this.selectedCityName = '';
        this.selectedYearValue = '2026';
        
        this.citiesDb = {
            'EG': ['Cairo', 'Alexandria', 'Luxor', 'Aswan', 'Sharm El-Sheikh'],
            'SA': ['Riyadh', 'Jeddah', 'Mecca', 'Medina', 'Dammam'],
            'AE': ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman'],
            'FR': ['Paris', 'Marseille', 'Lyon', 'Nice'],
            'US': ['New York', 'Los Angeles', 'Chicago', 'Miami'],
            'GB': ['London', 'Manchester', 'Liverpool', 'Edinburgh'],
            'IT': ['Rome', 'Milan', 'Venice', 'Florence'],
            'TR': ['Istanbul', 'Ankara', 'Antalya'],
            'MA': ['Casablanca', 'Marrakech', 'Tangier']
        };
        
        this.init();
    }

    async init() {
        this.showEmptyStates();
        this.updateRealTimeDates();
        await this.loadCountries();
        this.setupEventListeners();
        this.updatePlansUI(); 
    }

    updateRealTimeDates() {
        const now = new Date();
        const weatherDateElement = document.querySelector('#weather-view .weather-time');
        const sunDateElement = document.querySelector('.sun-date-display .date');
        const sunDayElement = document.querySelector('.sun-date-display .day');
        
        if (weatherDateElement) weatherDateElement.textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        if (sunDateElement) sunDateElement.textContent = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        if (sunDayElement) sunDayElement.textContent = now.toLocaleDateString('en-US', { weekday: 'long' });
    }

    async loadCountries() {
        this.countriesData = await this.api.getCountries();
        this.countriesData.sort((a, b) => {
            const nameA = a.name?.common || '';
            const nameB = b.name?.common || '';
            return nameA.localeCompare(nameB);
        });
        this.renderCountryOptions(this.countriesData);
    }

    renderCountryOptions(countries) {
        this.countryOptions.innerHTML = '';
        if (!countries || countries.length === 0) return;

        countries.forEach(country => {
            const flagSrc = country.flags?.png || '';
            const countryName = country.name?.common || 'Unknown';
            const countryCode = country.cca2 || '';

            const div = document.createElement('div');
            div.className = 'custom-select-option';
            div.innerHTML = `
                <div class="flag"><img src="${flagSrc}" class="flag-img"></div>
                <span class="country-name">${countryName}</span>
                <span class="country-code">${countryCode}</span>
            `;
            div.addEventListener('click', () => this.selectCountry(country));
            this.countryOptions.appendChild(div);
        });
    }

    selectCountry(country) {
        this.selectedCountryCode = country.cca2;
        this.triggerText.textContent = country.name?.common || 'Selected';
        this.triggerText.classList.remove('placeholder');
        this.triggerFlag.src = country.flags?.png || '';
        this.triggerFlag.style.display = 'block';
        this.closeAllDropdowns();
        this.updateCitiesDropdown(country.cca2);
        
        this.updateCountryInfoCard(country);
    }

    updateCitiesDropdown(countryCode) {
        this.cityOptions.innerHTML = '';
        this.selectedCityName = '';
        this.cityTriggerText.textContent = 'Select City';
        this.cityTriggerText.classList.add('placeholder');
        
        if (!countryCode) {
            this.cityTrigger.classList.add('disabled');
            return;
        }

        this.cityTrigger.classList.remove('disabled');
        const country = this.countriesData.find(c => c.cca2 === countryCode);
        let cities = this.citiesDb[countryCode] || (country && country.capital ? [country.capital[0]] : ['City']);
        
        cities.forEach(city => {
            const div = document.createElement('div');
            div.className = 'simple-select-option';
            div.innerHTML = `<i class="fa-solid fa-building option-icon"></i> ${city}`;
            div.addEventListener('click', () => {
                this.selectedCityName = city;
                this.cityTriggerText.textContent = city;
                this.cityTriggerText.classList.remove('placeholder');
                this.closeAllDropdowns();
            });
            this.cityOptions.appendChild(div);
        });
    }

    setupEventListeners() {
        this.countryTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = this.countryDropdown.classList.contains('open');
            this.closeAllDropdowns();
            if (!isOpen) {
                this.countryDropdown.classList.add('open');
                this.countryTrigger.classList.add('open');
                this.countrySearch.focus();
            }
        });

        this.countrySearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            const filtered = this.countriesData.filter(c => c.name?.common?.toLowerCase().includes(term));
            this.renderCountryOptions(filtered);
        });

        this.cityTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.cityTrigger.classList.contains('disabled')) return;
            const isOpen = this.cityDropdown.classList.contains('open');
            this.closeAllDropdowns();
            if (!isOpen) {
                this.cityDropdown.classList.add('open');
                this.cityTrigger.classList.add('open');
            }
        });

        this.yearTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = this.yearDropdown.classList.contains('open');
            this.closeAllDropdowns();
            if (!isOpen) {
                this.yearDropdown.classList.add('open');
                this.yearTrigger.classList.add('open');
            }
        });

        this.yearOptionsList.forEach(opt => {
            opt.addEventListener('click', (e) => {
                this.yearOptionsList.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                this.selectedYearValue = opt.getAttribute('data-value');
                this.yearTriggerText.textContent = this.selectedYearValue;
                this.closeAllDropdowns();
            });
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#country-select-wrapper') && 
                !e.target.closest('#city-select-wrapper') && 
                !e.target.closest('#year-select-wrapper')) {
                this.closeAllDropdowns();
            }
        });

        this.exploreBtn.addEventListener('click', () => {
            if (!this.selectedCountryCode) {
                Swal.fire('Please select a destination country!');
                return;
            }

            const country = this.countriesData.find(c => c.cca2 === this.selectedCountryCode);
            const city = this.selectedCityName || (country.capital ? country.capital[0] : 'N/A');
            
            this.state.updateSelection(this.selectedCountryCode, country.name.common, country.flags.png, city, this.selectedYearValue);
            
            if(this.selectedDestBox) this.selectedDestBox.style.display = 'flex';
            const selCountryName = document.getElementById('selected-country-name');
            if(selCountryName) selCountryName.textContent = country.name.common;
            const selCityName = document.getElementById('selected-city-name');
            if(selCityName) selCityName.textContent = `• ${city}`;
            const selCountryFlag = document.getElementById('selected-country-flag');
            if(selCountryFlag) selCountryFlag.src = country.flags.png;
            
            this.hideEmptyStates();
            this.updateOtherViewsHeaders(country, city, this.selectedYearValue);
            
            this.generateDynamicEvents(city, this.selectedYearValue);
            this.generateDynamicHolidays(country.name.common, this.selectedYearValue);
            this.generateDynamicLongWeekends(this.selectedYearValue);
            this.generateDynamicWeather(city);
            this.generateDynamicSunTimes(city);

            Swal.fire({
                title: `Exploring ${country.name.common}!`,
                text: `Destination updated to ${city} for ${this.selectedYearValue}`,
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        });

        if (this.clearBtn) {
            this.clearBtn.addEventListener('click', () => {
                this.selectedCountryCode = '';
                this.selectedCityName = '';
                this.triggerText.textContent = 'Select Country';
                this.triggerText.classList.add('placeholder');
                this.triggerFlag.style.display = 'none';
                this.cityTriggerText.textContent = 'Select City';
                this.cityTriggerText.classList.add('placeholder');
                this.cityTrigger.classList.add('disabled');
                this.cityOptions.innerHTML = '';
                
                this.showEmptyStates();
            });
        }

        document.body.addEventListener('click', (e) => {
            const filterBtn = e.target.closest('.plan-filter');
            if (filterBtn) {
                document.querySelectorAll('.plan-filter').forEach(b => b.classList.remove('active'));
                filterBtn.classList.add('active');
                this.currentPlanFilter = filterBtn.getAttribute('data-filter');
                this.updatePlansUI();
                return;
            }

            const saveBtn = e.target.closest('.save-action-btn');
            if (saveBtn) {
                const id = saveBtn.getAttribute('data-id');
                const title = saveBtn.getAttribute('data-title');
                const date = saveBtn.getAttribute('data-date');
                const type = saveBtn.getAttribute('data-type');

                if (saveBtn.classList.contains('saved')) {
                    PlanStorage.removePlan(id);
                    saveBtn.classList.remove('saved');
                    saveBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
                } else {
                    PlanStorage.savePlan({ id, title, date, type });
                    saveBtn.classList.add('saved');
                    saveBtn.innerHTML = '<i class="fa-solid fa-heart" style="color:red;"></i>';
                }
                this.updatePlansUI();
            }

            const removeBtn = e.target.closest('.btn-plan-remove');
            if (removeBtn) {
                const id = removeBtn.getAttribute('data-id');
                PlanStorage.removePlan(id);
                this.updatePlansUI();
                
                const relatedSaveBtn = document.querySelector(`.save-action-btn[data-id="${id}"]`);
                if(relatedSaveBtn) {
                    relatedSaveBtn.classList.remove('saved');
                    relatedSaveBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
                }
                Swal.fire({ title: 'Removed', text: 'Plan removed successfully', icon: 'success', timer: 1000, showConfirmButton: false });
            }

            const clearAllBtn = e.target.closest('#clear-all-plans-btn');
            if (clearAllBtn) {
                PlanStorage.clearAll();
                this.updatePlansUI();
                document.querySelectorAll('.save-action-btn.saved').forEach(btn => {
                    btn.classList.remove('saved');
                    btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
                });
                Swal.fire({ title: 'Cleared', text: 'All plans have been deleted', icon: 'success', timer: 1000, showConfirmButton: false });
            }
        });
    }

    closeAllDropdowns() {
        if(this.countryDropdown) this.countryDropdown.classList.remove('open');
        if(this.countryTrigger) this.countryTrigger.classList.remove('open');
        if(this.cityDropdown) this.cityDropdown.classList.remove('open');
        if(this.cityTrigger) this.cityTrigger.classList.remove('open');
        if(this.yearDropdown) this.yearDropdown.classList.remove('open');
        if(this.yearTrigger) this.yearTrigger.classList.remove('open');
    }

    showEmptyStates() {
        if(this.selectedDestBox) this.selectedDestBox.style.display = 'none';
        if(this.countryInfoBox) this.countryInfoBox.style.display = 'none';
        document.querySelectorAll('.view-header-selection').forEach(b => b.style.display = 'none');

        const views = [
            { id: 'holidays-content', icon: 'fa-calendar-xmark', title: 'No Country Selected', desc: 'Select a country from the dashboard to explore public holidays' },
            { id: 'events-content', icon: 'fa-ticket', title: 'No City Selected', desc: 'Select a country and city from the dashboard to discover events' },
            { id: 'weather-content', icon: 'fa-cloud-sun', title: 'No City Selected', desc: 'Select a country and city from the dashboard to see the weather forecast' },
            { id: 'lw-content', icon: 'fa-umbrella-beach', title: 'No Country Selected', desc: 'Select a country from the dashboard to discover long weekend opportunities' },
            { id: 'sun-times-content', icon: 'fa-sun', title: 'No City Selected', desc: 'Select a country and city from the dashboard to see sunrise and sunset times' }
        ];

        views.forEach(v => {
            const contentEl = document.getElementById(v.id);
            if (contentEl) {
                contentEl.style.display = 'none'; 
                let emptyState = document.getElementById(`empty-${v.id}`);
                if (!emptyState) {
                    emptyState = document.createElement('div');
                    emptyState.id = `empty-${v.id}`;
                    emptyState.className = 'empty-state-wrapper';
                    emptyState.innerHTML = `
                    <div class="empty-state" style="grid-column: 1 / -1; width: 100%; min-height: 40vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                      <div class="empty-icon"><i class="fa-solid ${v.icon}"></i></div>
                      <h3>${v.title}</h3>
                      <p>${v.desc}</p>
                      <button class="btn-primary">
                        <i class="fa-solid fa-earth-americas"></i> Go to Dashboard
                      </button>
                    </div>`;
                    contentEl.parentNode.insertBefore(emptyState, contentEl);
                } else {
                    emptyState.style.display = 'flex';
                }
            }
        });
    }

    hideEmptyStates() {
        const views = ['holidays-content', 'events-content', 'weather-content', 'lw-content', 'sun-times-content'];
        views.forEach(id => {
            const contentEl = document.getElementById(id);
            const emptyState = document.getElementById(`empty-${id}`);
            if (contentEl) contentEl.style.display = ''; 
            if (emptyState) emptyState.style.display = 'none';
        });
    }

    updateCountryInfoCard(country) {
        if(this.countryInfoBox) this.countryInfoBox.style.display = 'block';

        const titleH3 = document.querySelector('.dashboard-country-title h3');
        if(titleH3) titleH3.textContent = country.name.common;
        
        const officialName = document.querySelector('.dashboard-country-title .official-name');
        if(officialName) officialName.textContent = country.name.official || country.name.common;
        
        const dashboardFlag = document.querySelector('.dashboard-country-flag');
        if(dashboardFlag) dashboardFlag.src = country.flags.png;
        
        const region = document.querySelector('.dashboard-country-title .region');
        if(region) region.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${country.region || 'N/A'}`;

        const detailsValues = document.querySelectorAll('.dashboard-country-detail .value');
        if(detailsValues.length >= 7) {
            detailsValues[0].textContent = country.capital ? country.capital[0] : 'N/A';
            detailsValues[1].textContent = country.population ? country.population.toLocaleString() : 'N/A';
            detailsValues[2].textContent = country.area ? `${country.area.toLocaleString()} km²` : 'N/A';
            detailsValues[3].textContent = country.region || 'N/A';
            const iddRoot = country.idd?.root || '';
            const iddSuffix = country.idd?.suffixes ? country.idd.suffixes[0] : '';
            detailsValues[4].textContent = (iddRoot + iddSuffix) || 'N/A'; 
            detailsValues[5].textContent = country.car?.side ? country.car.side.charAt(0).toUpperCase() + country.car.side.slice(1) : 'N/A'; 
            detailsValues[6].textContent = country.startOfWeek ? country.startOfWeek.charAt(0).toUpperCase() + country.startOfWeek.slice(1) : 'N/A'; 
        }

        const extraTags = document.querySelectorAll('.dashboard-country-extra .extra-tags');
        if(extraTags[0]) {
            const currencies = country.currencies || {};
            const firstCurrency = Object.values(currencies)[0];
            extraTags[0].innerHTML = firstCurrency ? `<span class="extra-tag">${firstCurrency.name} (${firstCurrency.symbol || ''})</span>` : '<span class="extra-tag">N/A</span>';
        }
        if(extraTags[1]) {
            const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
            extraTags[1].innerHTML = `<span class="extra-tag">${languages}</span>`;
        }
        if(extraTags[2]) {
            const borders = country.borders || [];
            extraTags[2].innerHTML = borders.length > 0 ? borders.map(b => `<span class="extra-tag border-tag">${b}</span>`).join('') : '<span class="extra-tag">No land borders</span>';
        }

        const mapBtn = document.querySelector('.btn-map-link');
        if(mapBtn) {
            mapBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(country.name.common)}`;
            mapBtn.target = "_blank";
        }
    }

    updateOtherViewsHeaders(country, city, year) {
        document.querySelectorAll('.view-header-selection').forEach(badge => badge.style.display = 'flex');

        const updateBadge = (selector, cityStr, yearStr) => {
            const badge = document.querySelector(`${selector} .current-selection-badge`);
            if (badge) {
                const img = badge.querySelector('img');
                const span = badge.querySelector('span');
                const selCity = badge.querySelector('.selection-city');
                const selYear = badge.querySelector('.selection-year');
                
                if(img) img.src = country.flags.png;
                if(span) span.textContent = country.name.common;
                if(selCity && cityStr) selCity.textContent = cityStr;
                if(selYear && yearStr) selYear.textContent = yearStr;
            }
        };

        const emptyStates = document.querySelectorAll('.empty-state');
        emptyStates.forEach(state => {
            if (!state.closest('#my-plans-view')) { 
                state.style.display = 'none';
            }
        });

        updateBadge('#holidays-view', null, year);
        updateBadge('#weather-view', `• ${city}`, null);
        updateBadge('#events-view', `• ${city}`, null);
        updateBadge('#long-weekends-view', null, year);
    }

    generateDynamicEvents(city, year) {
        const eventsContent = document.getElementById('events-content');
        if(!eventsContent) return;
        
        const r = city.length;
        const eventTypes = [
            { img: '1493225457124-a3eb161ffa5f', cat: 'Music', title: (r % 2 === 0 ? 'Live Concert' : 'Acoustic Night') },
            { img: '1461896836934-ffe607ba8211', cat: 'Sports', title: (r % 3 === 0 ? 'Championship Match' : 'Local Derby Game') },
            { img: '1507676184212-d03ab07a01bf', cat: 'Arts', title: 'Grand Exhibition' },
            { img: '1514320291840-2e0a9bf2a9ae', cat: 'Music', title: 'Symphony Orchestra' }
        ];

        eventsContent.innerHTML = ''; 
        eventsContent.style.display = 'grid';

        const savedPlans = PlanStorage.getPlans();

        eventTypes.forEach((event, idx) => {
            const month = ['Jan', 'Mar', 'Jun', 'Oct'][idx];
            const fullTitle = `${event.title} in ${city}`;
            const fullDate = `${month} 15, ${year} at 20:00`;
            const id = btoa(fullTitle + fullDate).substring(0, 15);
            
            const isSaved = savedPlans.some(p => p.id === id);
            const heartIcon = isSaved ? '<i class="fa-solid fa-heart" style="color:red;"></i>' : '<i class="fa-regular fa-heart"></i>';
            const savedClass = isSaved ? 'saved' : '';

            const html = `
            <div class="event-card">
              <div class="event-card-image">
                <img src="https://images.unsplash.com/photo-${event.img}?w=400&h=200&fit=crop" alt="${event.cat}">
                <span class="event-card-category">${event.cat}</span>
                <button class="event-card-save save-action-btn ${savedClass}" data-id="${id}" data-title="${fullTitle}" data-date="${fullDate}" data-type="event">${heartIcon}</button>
              </div>
              <div class="event-card-body">
                <h3>${fullTitle}</h3>
                <div class="event-card-info">
                  <div><i class="fa-regular fa-calendar"></i>${fullDate}</div>
                  <div><i class="fa-solid fa-location-dot"></i>Main Arena, ${city}</div>
                </div>
                <div class="event-card-footer">
                  <button class="btn-event save-action-btn ${savedClass}" data-id="${id}" data-title="${fullTitle}" data-date="${fullDate}" data-type="event">
                    ${isSaved ? 'Saved' : '<i class="fa-regular fa-heart"></i> Save'}
                  </button>
                  <a href="#" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>`;
            eventsContent.innerHTML += html;
        });
    }

    generateDynamicHolidays(countryName, year) {
        const holidaysContent = document.getElementById('holidays-content');
        if(!holidaysContent) return;

        holidaysContent.innerHTML = '';
        holidaysContent.style.display = 'grid';
        
        const fakeHolidays = [
            { day: '1', month: 'Jan', title: 'New Year', type: 'Public' },
            { day: '15', month: 'Apr', title: 'Spring Festival', type: 'Public' },
            { day: '1', month: 'May', title: 'Labor Day', type: 'Public' },
            { day: '12', month: 'Aug', title: 'National Day', type: 'Public' }
        ];

        const savedPlans = PlanStorage.getPlans();

        fakeHolidays.forEach(h => {
            const fullTitle = `${h.title} in ${countryName}`;
            const fullDate = `${h.month} ${h.day}, ${year}`;
            const id = btoa(fullTitle + fullDate).substring(0, 15);
            
            const isSaved = savedPlans.some(p => p.id === id);
            const heartIcon = isSaved ? '<i class="fa-solid fa-heart" style="color:red;"></i>' : '<i class="fa-regular fa-heart"></i>';
            const savedClass = isSaved ? 'saved' : '';

            const html = `
            <div class="holiday-card">
              <div class="holiday-card-header">
                <div class="holiday-date-box"><span class="day">${h.day}</span><span class="month">${h.month}</span></div>
                <button class="holiday-action-btn save-action-btn ${savedClass}" data-id="${id}" data-title="${fullTitle}" data-date="${fullDate}" data-type="holiday">${heartIcon}</button>
              </div>
              <h3>${fullTitle}</h3>
              <p class="holiday-name">${year} Celebration</p>
              <div class="holiday-card-footer">
                <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> Estimated</span>
                <span class="holiday-type-badge">${h.type}</span>
              </div>
            </div>`;
            holidaysContent.innerHTML += html;
        });
    }

    generateDynamicLongWeekends(year) {
        const lwContent = document.getElementById('lw-content');
        if(!lwContent) return;

        lwContent.style.display = 'grid';
        lwContent.innerHTML = '';
        const savedPlans = PlanStorage.getPlans();

        const lwData = [
            { num: 1, days: 4, date: `Jan 1 - Jan 4, ${year}` },
            { num: 2, days: 3, date: `May 1 - May 3, ${year}` }
        ];

        lwData.forEach(lw => {
            const fullTitle = `Long Weekend #${lw.num}`;
            const id = btoa(fullTitle + lw.date).substring(0, 15);
            const isSaved = savedPlans.some(p => p.id === id);
            const heartIcon = isSaved ? '<i class="fa-solid fa-heart" style="color:red;"></i>' : '<i class="fa-regular fa-heart"></i>';
            const savedClass = isSaved ? 'saved' : '';

            lwContent.innerHTML += `
            <div class="lw-card">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${lw.days} Days</span>
                <button class="holiday-action-btn save-action-btn ${savedClass}" data-id="${id}" data-title="${fullTitle}" data-date="${lw.date}" data-type="longweekend">${heartIcon}</button>
              </div>
              <h3>${fullTitle}</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${lw.date}</div>
              <div class="lw-info-box success"><i class="fa-solid fa-check-circle"></i> Perfect for a mini-trip!</div>
            </div>`;
        });
    }

    generateDynamicWeather(city) {
        const weatherLoc = document.querySelector('#weather-view .weather-location span:first-of-type');
        if(weatherLoc) weatherLoc.textContent = city;

        const randomTemp = Math.floor(Math.random() * (35 - 10 + 1)) + 10;
        const tempElement = document.querySelector('#weather-view .weather-hero-temp .temp-value');
        if(tempElement) tempElement.textContent = randomTemp;
    }

    generateDynamicSunTimes(city) {
        const sunLocH2 = document.querySelector('.sun-location h2');
        if(sunLocH2) sunLocH2.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${city}`;
    }

    updatePlansUI() {
        const plans = PlanStorage.getPlans();
        
        const badge = document.getElementById('plans-count');
        const statsSaved = document.getElementById('stat-saved');
        if (badge) {
            badge.textContent = plans.length;
            plans.length > 0 ? badge.classList.remove('hidden') : badge.classList.add('hidden');
        }
        if (statsSaved) statsSaved.textContent = plans.length;

        const allCount = document.getElementById('filter-all-count');
        const holidayCount = document.getElementById('filter-holiday-count');
        const eventCount = document.getElementById('filter-event-count');
        const lwCount = document.getElementById('filter-lw-count');

        if(allCount) allCount.textContent = plans.length;
        if(holidayCount) holidayCount.textContent = plans.filter(p => p.type === 'holiday').length;
        if(eventCount) eventCount.textContent = plans.filter(p => p.type === 'event').length;
        if(lwCount) lwCount.textContent = plans.filter(p => p.type === 'longweekend').length;

        const plansContent = document.getElementById('plans-content');
        if (!plansContent) return;

        let filteredPlans = plans;
        if (this.currentPlanFilter && this.currentPlanFilter !== 'all') {
            filteredPlans = plans.filter(p => p.type === this.currentPlanFilter);
        }

        if (filteredPlans.length === 0) {
            plansContent.innerHTML = `
            <div class="empty-state">
              <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
              <h3>No Saved Plans Yet</h3>
              <p>Start exploring and save holidays, events, or long weekends you like!</p>
              <button class="btn-primary" id="start-exploring-btn">
                <i class="fa-solid fa-compass"></i> Start Exploring
              </button>
            </div>`;
            return;
        }

        let html = '';
        filteredPlans.forEach(p => {
            let icon = 'calendar-check';
            if(p.type === 'event') icon = 'ticket';
            if(p.type === 'longweekend') icon = 'umbrella-beach';

            html += `
            <div class="plan-card">
              <span class="plan-card-type ${p.type}">${p.type}</span>
              <div class="plan-card-content">
                <h4>${p.title}</h4>
                <div class="plan-card-details">
                  <div><i class="fa-solid fa-${icon}"></i> ${p.date}</div>
                </div>
                <div class="plan-card-actions">
                  <button class="btn-plan-remove" data-id="${p.id}"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
              </div>
            </div>`;
        });
        plansContent.innerHTML = html;
    }
}

// 6. Currency Converter Logic
class CurrencyConverter {
    constructor() {
        this.amountInput = document.getElementById('currency-amount');
        this.fromSelect = document.getElementById('currency-from');
        this.toSelect = document.getElementById('currency-to');
        this.convertBtn = document.getElementById('convert-btn');
        this.swapBtn = document.getElementById('swap-currencies-btn');
        this.resultDiv = document.querySelector('.conversion-display');
        this.rateInfo = document.querySelector('.exchange-rate-info p');
        
        this.mockRates = { 'USD': 1, 'EUR': 0.92, 'GBP': 0.79, 'EGP': 48.50 };

        if (this.convertBtn) this.convertBtn.addEventListener('click', () => this.convert());
        if (this.swapBtn) {
            this.swapBtn.addEventListener('click', () => {
                const temp = this.fromSelect.value;
                this.fromSelect.value = this.toSelect.value;
                this.toSelect.value = temp;
                this.convert();
            });
        }
    }

    convert() {
        if (!this.amountInput || !this.fromSelect || !this.toSelect) return;
        
        const amount = parseFloat(this.amountInput.value) || 0;
        const from = this.fromSelect.value;
        const to = this.toSelect.value;
        
        const rate = this.mockRates[to] / this.mockRates[from];
        const converted = (amount * rate).toFixed(2);
        
        if (this.resultDiv) {
            this.resultDiv.innerHTML = `
                <div class="conversion-from"><span class="amount">${amount}</span><span class="currency-code">${from}</span></div>
                <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
                <div class="conversion-to"><span class="amount">${converted}</span><span class="currency-code">${to}</span></div>
            `;
        }
        if (this.rateInfo) {
            this.rateInfo.textContent = `1 ${from} = ${rate.toFixed(2)} ${to}`;
        }
    }
}

// 7. App Class
class WanderlustApp {
    constructor() {
        this.state = new AppState();
        this.api = new ApiService();
        this.router = new Router();
        this.dashboard = new DashboardView(this.state, this.api);
        this.currency = new CurrencyConverter();
        
        this.initClock();
    }

    initClock() {
        const timeElement = document.getElementById('current-datetime');
        const updateTime = () => {
            const now = new Date();
            if (timeElement) {
                const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
                timeElement.textContent = now.toLocaleDateString('en-US', options);
            }
        };

        updateTime();
        setInterval(updateTime, 60000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new WanderlustApp();
});