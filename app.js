const tabel_columns = document.querySelectorAll(".tabel-column");
tabel_columns.forEach(tabel => {
    tabel.addEventListener('mouseenter', ()=>{
        tabel.classList.add("dark");       
        const tick_spans = document.querySelectorAll(`#${tabel.id} #tick`); 
        tick_spans.forEach(span => {
            span.style.backgroundImage = "url('./resources/check.svg')"
        })
        
    })
})

tabel_columns.forEach(tabel => {
    tabel.addEventListener('mouseleave', ()=>{
        tabel.classList.remove("dark");
        const tick_spans = document.querySelectorAll(`#${tabel.id} #tick`); 
        tick_spans.forEach(span => {
            span.style.backgroundImage = "url('./resources/check-1.svg')"
        })
    })
})