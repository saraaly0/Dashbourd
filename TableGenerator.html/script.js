
const table = document.createElement('table');
table.className = 'data-table';


const data = [
    ['1', 'John Doe', 'Developer', 'Active'],
    ['2', 'Jane Smith', 'Designer', 'Pending'],
    ['3', 'Bob Johnson', 'Manager', 'Active'],
    ['4', 'Alice Brown', 'QA Engineer', 'Inactive']
];


function generateTable() {
    
    let tableHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
    `;

    
    data.forEach(rowData => {
        
        const statusClass = `status-${rowData[3].toLowerCase()}`;
        
        tableHTML += `
            <tr>
                <td>${rowData[0]}</td>
                <td>${rowData[1]}</td>
                <td>${rowData[2]}</td>
                <td class="${statusClass}">${rowData[3]}</td>
            </tr>
        `;
    });

    tableHTML += '</tbody>';
    
    
    table.innerHTML = tableHTML;
    
    
    document.getElementById('container').appendChild(table);
}


generateTable();