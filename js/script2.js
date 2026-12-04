/*
Russell Braden Welsh
ITN260-601 Web Technologies
12/3/26
Final Project
*/

async function populateTable() {
    //Variables
    const apiUrl = 'https://swapi.dev/api/starships/?format=json';
    const tableBody = document.querySelector('#data-table tbody');
    const loader = document.getElementById('loader');

    /*Fetch the api check if it gets a response and then get the json.
    Afterwards loop through the data and implement it into the table*/
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const names = await response.json();
        console.log(names);

        tableBody.innerHTML = '';

        let id = 1;

        names.results.forEach(starship => {
            const row = document.createElement('tr');

            const attributeCell = document.createElement('td');
            attributeCell.textContent = id++;

            const valueCell = document.createElement('td');
            valueCell.textContent = starship.name;

            row.appendChild(attributeCell);
            row.appendChild(valueCell);
            tableBody.appendChild(row);
        });

    } catch (error) {
        //When failed to fetch data display error in the table
        console.error('Failed to fetch data:', error);
        tableBody.innerHTML = '<tr><td colspan="4">Error loading data.</td></tr>';
    } finally {
        //Hide loader symbol when finished
        loader.hidden = true;
    }
}

//Call function
populateTable();