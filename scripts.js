// Function to fetch address from ViaCEP API
async function fetchAddress(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
        fillAddressFields(data);
        }
    } catch (error) {
        console.error('Error fetching address:', error);
    }
}

// Function to fill specific address fields
function fillAddressFields(data) {
    const logradouroField = document.getElementById('logradouro');
    const bairroField = document.getElementById('bairro');
    const cidadeField = document.getElementById('cidade');
    const ufField = document.getElementById('estado');

    if (logradouroField) logradouroField.value = data.logradouro || '';
    if (bairroField) bairroField.value = data.bairro || '';
    if (cidadeField) cidadeField.value = data.localidade || '';
    if (ufField) ufField.value = data.uf || '';

    // Save after filling
    saveFormData();
}

// Function to save all form data to localStorage
function saveFormData() {
    const data = {};
    const form = document.getElementById('formulario');
    if (!form) return;

    form.querySelectorAll('input, select, textarea').forEach(field => {
        const key = field.name || field.id;
        if (key) {
        data[key] = field.value;
        }
    });
    localStorage.setItem('formData', JSON.stringify(data));
}

// Function to load and populate form data from localStorage
function loadFormData() {
    try {
        const savedData = localStorage.getItem('formData');
        if (!savedData) return;

        const data = JSON.parse(savedData);
        const form = document.getElementById('formulario');
        if (!form) return;

        Object.entries(data).forEach(([key, value]) => {
            const field = form.querySelector(`[name="${key}"], #${key}`) || document.getElementById(key);
            if (field && (field.tagName === 'INPUT' || field.tagName === 'SELECT' || field.tagName === 'TEXTAREA')) {
                field.value = value;
            }
        }); 
    } catch (error) {
        console.error('Error loading form data:', error);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadFormData();

    const form = document.getElementById('formulario');
    if (form) {
        form.addEventListener('input', saveFormData);
    }

    const cepField = document.getElementById('cep');
    if (cepField) {
        cepField.addEventListener('input', (e) => {
            // Mask to digits only
            e.target.value = e.target.value.replace(/\D/g, '');
            const cep = e.target.value;
            if (cep.length === 8) {
                fetchAddress(cep);
            }
        });
    }
});