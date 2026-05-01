// ── STUDENT DATA (50 Students) ──
const students = [
  { sno: 1,  roll: "2401001", name: "Aarav Sharma",       father: "Rajesh Sharma"       },
  { sno: 2,  roll: "2401002", name: "Aditi Verma",        father: "Suresh Verma"        },
  { sno: 3,  roll: "2401003", name: "Akash Gupta",        father: "Ramesh Gupta"        },
  { sno: 4,  roll: "2401004", name: "Ananya Singh",       father: "Mahesh Singh"        },
  { sno: 5,  roll: "2401005", name: "Arjun Yadav",        father: "Dinesh Yadav"        },
  { sno: 6,  roll: "2401006", name: "Bhavna Patel",       father: "Haresh Patel"        },
  { sno: 7,  roll: "2401007", name: "Chetan Mishra",      father: "Yogesh Mishra"       },
  { sno: 8,  roll: "2401008", name: "Deepika Joshi",      father: "Naresh Joshi"        },
  { sno: 9,  roll: "2401009", name: "Dev Chauhan",        father: "Sunil Chauhan"       },
  { sno: 10, roll: "2401010", name: "Divya Tiwari",       father: "Arvind Tiwari"       },
  { sno: 11, roll: "2401011", name: "Gaurav Pandey",      father: "Vinod Pandey"        },
  { sno: 12, roll: "2401012", name: "Harshita Saxena",    father: "Anil Saxena"         },
  { sno: 13, roll: "2401013", name: "Hemant Rajput",      father: "Rakesh Rajput"       },
  { sno: 14, roll: "2401014", name: "Isha Agarwal",       father: "Pradeep Agarwal"     },
  { sno: 15, roll: "2401015", name: "Jayesh Kumar",       father: "Sanjay Kumar"        },
  { sno: 16, roll: "2401016", name: "Kajal Dubey",        father: "Ashok Dubey"         },
  { sno: 17, roll: "2401017", name: "Kartik Soni",        father: "Manoj Soni"          },
  { sno: 18, roll: "2401018", name: "Khushi Rai",         father: "Vijay Rai"           },
  { sno: 19, roll: "2401019", name: "Kunal Jain",         father: "Kamal Jain"          },
  { sno: 20, roll: "2401020", name: "Laxmi Nair",         father: "Gopalan Nair"        },
  { sno: 21, roll: "2401021", name: "Manish Thakur",      father: "Ramesh Thakur"       },
  { sno: 22, roll: "2401022", name: "Meera Pillay",       father: "Krishna Pillay"      },
  { sno: 23, roll: "2401023", name: "Mohit Bansal",       father: "Suresh Bansal"       },
  { sno: 24, roll: "2401024", name: "Neha Tripathi",      father: "Gyanesh Tripathi"    },
  { sno: 25, roll: "2401025", name: "Nikhil Shukla",      father: "Brij Shukla"         },
  { sno: 26, roll: "2401026", name: "Nisha Awasthi",      father: "Ramchandra Awasthi"  },
  { sno: 27, roll: "2401027", name: "Om Prakash Meena",   father: "Tulsi Ram Meena"     },
  { sno: 28, roll: "2401028", name: "Payal Garg",         father: "Sanjiv Garg"         },
  { sno: 29, roll: "2401029", name: "Piyush Malhotra",    father: "Dinesh Malhotra"     },
  { sno: 30, roll: "2401030", name: "Pooja Dixit",        father: "Shyam Dixit"         },
  { sno: 31, roll: "2401031", name: "Prateek Nigam",      father: "Rajiv Nigam"         },
  { sno: 32, roll: "2401032", name: "Priya Srivastava",   father: "Alok Srivastava"     },
  { sno: 33, roll: "2401033", name: "Rahul Bajpai",       father: "Navin Bajpai"        },
  { sno: 34, roll: "2401034", name: "Ritu Chaudhary",     father: "Devraj Chaudhary"    },
  { sno: 35, roll: "2401035", name: "Rohan Kesharwani",   father: "Sushil Kesharwani"   },
  { sno: 36, roll: "2401036", name: "Sachin Verma",       father: "Anand Verma"         },
  { sno: 37, roll: "2401037", name: "Sakshi Yadav",       father: "Brij Mohan Yadav"    },
  { sno: 38, roll: "2401038", name: "Sanjeev Tomar",      father: "Jagdish Tomar"       },
  { sno: 39, roll: "2401039", name: "Shreya Bhatt",       father: "Hemant Bhatt"        },
  { sno: 40, roll: "2401040", name: "Shubham Katiyar",    father: "Ramprasad Katiyar"   },
  { sno: 41, roll: "2401041", name: "Sneha Rastogi",      father: "Praveen Rastogi"     },
  { sno: 42, roll: "2401042", name: "Sumit Pandey",       father: "Sooraj Pandey"       },
  { sno: 43, roll: "2401043", name: "Supriya Dwivedi",    father: "Harish Dwivedi"      },
  { sno: 44, roll: "2401044", name: "Tanvi Bhatnagar",    father: "Mukesh Bhatnagar"    },
  { sno: 45, roll: "2401045", name: "Tushar Upadhyay",    father: "Girish Upadhyay"     },
  { sno: 46, roll: "2401046", name: "Udit Narayan",       father: "Satish Narayan"      },
  { sno: 47, roll: "2401047", name: "Varsha Maurya",      father: "Ramdeen Maurya"      },
  { sno: 48, roll: "2401048", name: "Vikas Pathak",       father: "Shivprasad Pathak"   },
  { sno: 49, roll: "2401049", name: "Vipul Srivastava",   father: "Aditya Srivastava"   },
  { sno: 50, roll: "2401050", name: "Yash Chandra",       father: "Suresh Chandra"      }
];

// ── STATE ──
let attendance = {};  // attendance[rollNo][dateStr] = 'P' | 'A' | ''
let currentDates = [];

// ── INIT ──
window.onload = function () {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  document.getElementById('monthPicker').value = `${yyyy}-${mm}`;
  updateSummary();
};

// ── GENERATE DATES FOR SELECTED MONTH ──
function generateDates() {
  const monthVal = document.getElementById('monthPicker').value;
  if (!monthVal) { alert('Please select a month first!'); return; }

  const [year, month] = monthVal.split('-').map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();

  currentDates = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month - 1, d);
    const day = dateObj.getDay();
    if (day !== 0) { // exclude Sundays (0)
      const dateStr = `${String(d).padStart(2,'0')}`;
      currentDates.push({ dateStr, day, fullDate: `${year}-${String(month).padStart(2,'0')}-${String(d).padStart(2,'0')}` });
    }
  }

  buildTable();
  document.getElementById('noData').classList.remove('show');
  updateSummary();
}

// ── BUILD TABLE ──
function buildTable() {
  const headerRow = document.getElementById('headerRow');
  const tbody = document.getElementById('tableBody');

  // Clear existing date columns (keep first 4 cols)
  const existingThs = headerRow.querySelectorAll('th');
  for (let i = existingThs.length - 1; i >= 4; i--) existingThs[i].remove();

  // Remove total/percent headers if they exist
  headerRow.querySelectorAll('.total-col').forEach(el => el.remove());

  // Add date headers
  const dayNames = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  currentDates.forEach(({ dateStr, day }) => {
    const th = document.createElement('th');
    th.className = 'date-col';
    th.innerHTML = `${dateStr}<br><span style="opacity:.7;font-size:9px">${dayNames[day]}</span>`;
    headerRow.appendChild(th);
  });

  // Total & % headers
  const thTotal = document.createElement('th');
  thTotal.className = 'total-col';
  thTotal.textContent = 'Present';
  headerRow.appendChild(thTotal);

  const thPct = document.createElement('th');
  thPct.className = 'total-col';
  thPct.textContent = '%';
  headerRow.appendChild(thPct);

  // Build rows
  tbody.innerHTML = '';
  students.forEach(stu => {
    if (!attendance[stu.roll]) attendance[stu.roll] = {};

    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td class="sno">${stu.sno}</td>
      <td class="roll">${stu.roll}</td>
      <td class="name">${stu.name}</td>
      <td class="fname">${stu.father}</td>
    `;

    // Date dropdowns
    currentDates.forEach(({ fullDate }) => {
      const td = document.createElement('td');
      td.className = 'att-cell';

      const sel = document.createElement('select');
      sel.className = 'att-select';
      sel.dataset.roll = stu.roll;
      sel.dataset.date = fullDate;

      const optBlank = new Option('—', '');
      const optP     = new Option('P', 'P');
      const optA     = new Option('A', 'A');
      sel.add(optBlank); sel.add(optP); sel.add(optA);

      sel.value = attendance[stu.roll][fullDate] || '';
      applySelectStyle(sel);

      sel.addEventListener('change', function () {
        attendance[this.dataset.roll][this.dataset.date] = this.value;
        applySelectStyle(this);
        updateRow(stu.roll);
        updateSummary();
      });

      td.appendChild(sel);
      tr.appendChild(td);
    });

    // Total present cell
    const tdTotal = document.createElement('td');
    tdTotal.className = 'total-cell';
    tdTotal.id = `total-${stu.roll}`;
    tr.appendChild(tdTotal);

    // Percent cell
    const tdPct = document.createElement('td');
    tdPct.className = 'percent-cell';
    tdPct.id = `pct-${stu.roll}`;
    tr.appendChild(tdPct);

    tbody.appendChild(tr);
    updateRow(stu.roll);
  });

  updateSummary();
}

// ── STYLE DROPDOWN ──
function applySelectStyle(sel) {
  sel.classList.remove('present', 'absent');
  if (sel.value === 'P') sel.classList.add('present');
  else if (sel.value === 'A') sel.classList.add('absent');
}

// ── UPDATE ROW TOTALS ──
function updateRow(roll) {
  if (!currentDates.length) return;
  const rec = attendance[roll] || {};
  let present = 0, total = 0;

  currentDates.forEach(({ fullDate }) => {
    const v = rec[fullDate];
    if (v === 'P') { present++; total++; }
    else if (v === 'A') { total++; }
  });

  const pct = total > 0 ? Math.round((present / total) * 100) : 0;

  const tdTotal = document.getElementById(`total-${roll}`);
  const tdPct   = document.getElementById(`pct-${roll}`);
  if (tdTotal) tdTotal.textContent = `${present}/${total}`;
  if (tdPct) {
    tdPct.textContent = total > 0 ? `${pct}%` : '—';
    tdPct.className = 'percent-cell ' + (pct >= 75 ? 'high' : (total > 0 ? 'low' : ''));
  }
}

// ── MARK ALL PRESENT (today's column) ──
function markAllPresent() {
  if (!currentDates.length) { alert('Please generate the sheet first!'); return; }

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const found = currentDates.find(d => d.fullDate === todayStr);

  if (!found) {
    // If today not in selected month, mark all for first date
    const target = currentDates[0].fullDate;
    markColumnPresent(target);
  } else {
    markColumnPresent(todayStr);
  }
  updateSummary();
}

function markColumnPresent(dateStr) {
  students.forEach(stu => {
    if (!attendance[stu.roll]) attendance[stu.roll] = {};
    attendance[stu.roll][dateStr] = 'P';
    const sel = document.querySelector(`select[data-roll="${stu.roll}"][data-date="${dateStr}"]`);
    if (sel) { sel.value = 'P'; applySelectStyle(sel); }
    updateRow(stu.roll);
  });
}

// ── RESET ALL ──
function resetAll() {
  if (!confirm('Are you sure? All attendance data will be cleared.')) return;
  attendance = {};
  students.forEach(stu => { attendance[stu.roll] = {}; });
  document.querySelectorAll('select.att-select').forEach(sel => {
    sel.value = '';
    applySelectStyle(sel);
  });
  students.forEach(stu => updateRow(stu.roll));
  updateSummary();
}

// ── UPDATE SUMMARY STRIP ──
function updateSummary() {
  document.getElementById('sumTotal').textContent = students.length;
  document.getElementById('sumDays').textContent = currentDates.length;

  if (!currentDates.length) {
    document.getElementById('sumPresent').textContent = 0;
    document.getElementById('sumAbsent').textContent = 0;
    document.getElementById('sumPercent').textContent = '0%';
    return;
  }

  // Use first available date for "today" present/absent count
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const refDate = currentDates.find(d => d.fullDate === todayStr)?.fullDate || currentDates[currentDates.length - 1].fullDate;

  let presentToday = 0, absentToday = 0;
  let totalPresent = 0, totalMarked = 0;

  students.forEach(stu => {
    const rec = attendance[stu.roll] || {};
    const v = rec[refDate];
    if (v === 'P') presentToday++;
    else if (v === 'A') absentToday++;

    currentDates.forEach(({ fullDate }) => {
      const val = rec[fullDate];
      if (val === 'P') { totalPresent++; totalMarked++; }
      else if (val === 'A') { totalMarked++; }
    });
  });

  const avgPct = totalMarked > 0 ? Math.round((totalPresent / totalMarked) * 100) : 0;

  document.getElementById('sumPresent').textContent = presentToday;
  document.getElementById('sumAbsent').textContent = absentToday;
  document.getElementById('sumPercent').textContent = totalMarked > 0 ? `${avgPct}%` : '0%';
}