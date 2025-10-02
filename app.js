// =========================================================
// 1. TOAST BİLDİRİM FONKSİYONLARI (Bootstrap)
// =========================================================
function showToast(type) {
    const successToastEl = document.querySelector('#liveToastSuccess'); 
    const errorToastEl = document.querySelector('#liveToastError');

    if (type === 'success') {
        $(errorToastEl).toast('hide');
        $(successToastEl).toast('show');
    } else if (type === 'error') {
        $(successToastEl).toast('hide');
        $(errorToastEl).toast('show');
    }
}

// =========================================================
// 2. ANA LİSTE ELEMANLARI
// =========================================================

const listDOM = document.querySelector('#list');
const taskInputDOM = document.querySelector('#task');

// Görevlere tamamlama ve silme özelliği ekler
function attachEventListeners(li) {
    // 2.1.1. Tamamlama (Checked) Özelliği
    li.addEventListener('click', function() {
        li.classList.toggle('checked');
        saveListToLocalStorage();
    });

    // 2.1.2. Silme Özelliği
    const span = li.querySelector('.close');
    if (span) {
        span.onclick = function(e) {
            e.stopPropagation(); // li tıklamasını engeller
            const div = this.parentElement;
            div.style.display = 'none';
            saveListToLocalStorage();
        };
    }
}


// 2.2. YENİ ELEMENT EKLEME FONKSİYONU (Butona tıklandığında çalışan kritik kod)
window.newElement = function() { // Global erişimi sağlamak için window.newElement kullanıldı
    const inputValue = taskInputDOM.value.trim();
    
    if (inputValue === "") {
        showToast('error');
        return;
    }

    // Yeni li elementini olusturma
    const li = document.createElement("li");
    const t = document.createTextNode(inputValue);
    li.appendChild(t);

    // li elementini listeye ekle
    listDOM.appendChild(li); 
    taskInputDOM.value = "";

    // Silme butonu (close) olusturma
    const span = document.createElement("span");
    const txt = document.createTextNode("\u00D7");
    span.className = "close";
    span.appendChild(txt);
    li.appendChild(span);

    // Yeni elemente dinleyicileri ekle
    attachEventListeners(li);
    
    showToast('success');
    saveListToLocalStorage();
}

// =========================================================
// 3. LOCAL STORAGE
// =========================================================

// Local Storage'dan listeyi yukle
function loadListFromLocalStorage() {
    const savedList = localStorage.getItem("todoList");
    if (savedList) {
        // HTML'deki baslangic gorevlerini temizle
        listDOM.innerHTML = '';
        
        const tasks = JSON.parse(savedList);
        
        tasks.forEach(task => {
            const li = document.createElement("li");
            const t = document.createTextNode(task.text);
            li.appendChild(t);

            if (task.checked) {
                li.classList.add('checked');
            }

            // Silme butonu olusturma
            const span = document.createElement("span");
            const txt = document.createTextNode("\u00D7");
            span.className = "close";
            span.appendChild(txt);
            li.appendChild(span);

            listDOM.appendChild(li);
            attachEventListeners(li);
        });
    } else {
         // Local Storage'da veri yoksa, HTML'deki mevcut gorevlere dinleyicileri ekle
        document.querySelectorAll('#list li').forEach(li => {
             if (!li.querySelector('.close')) {
                 const span = document.createElement("span");
                 const txt = document.createTextNode("\u00D7");
                 span.className = "close";
                 span.appendChild(txt);
                 li.appendChild(span);
            }
            attachEventListeners(li);
        });
    }
}

// Local Storage'a listeyi kaydet
function saveListToLocalStorage() {
    const listItems = document.querySelectorAll('#list li');
    const tasks = [];
    
    listItems.forEach(li => {
        if (li.style.display !== 'none') {
            tasks.push({
                text: li.firstChild.textContent,
                checked: li.classList.contains('checked')
            });
        }
    });

    localStorage.setItem("todoList", JSON.stringify(tasks));
}


// Sayfa yuklendiginde Local Storage'dan listeyi yukle ve dinleyicileri ata
document.addEventListener('DOMContentLoaded', loadListFromLocalStorage);