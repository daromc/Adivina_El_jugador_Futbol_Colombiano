/*******************************************************
 * PLAYER DATA
 * -----------------------------------------------------
 * This array contains all players used in the game.
 * Each object represents ONE player and includes:
 *
 * - firstName : Player’s first name
 * - lastName  : Player’s last name
 * - country   : National team
 * - clubs     : Array of clubs the player has played for
 * - position  : Playing position (Forward, Midfielder, etc.)
 *
 * This structure allows:
 * - Flexible hint generation
 * - Easy filtering and expansion
 * - Clean name comparison logic
 *******************************************************/

var players = [
    
{ firstName: "Radamel", lastName: "Falcao", country: "Colombia", clubs: ["River Plate", "Porto", "Atletico Madrid", "Monaco", "Manchester United", "Chelsea", "Galatasaray", "Rayo Vallecano", "Millonarios"], position: "Forward" },

{ firstName: "James", lastName: "Rodriguez", country: "Colombia", clubs: ["Envigado", "Banfield", "Porto", "Monaco", "Real Madrid", "Bayern Munich", "Everton", "Al-Rayyan", "Olympiacos", "Sao Paulo"], position: "Midfielder" },

{ firstName: "Rene", lastName: "Higuita", country: "Colombia", clubs: ["Millonarios", "Atletico Nacional", "Valladolid", "Veracruz", "Independiente Medellin"], position: "Goalkeeper" },

{ firstName: "Faustino", lastName: "Asprilla", country: "Colombia", clubs: ["Cucuta Deportivo", "Atletico Nacional", "Parma", "Newcastle United", "Palmeiras", "Fluminense"], position: "Forward" },

{ firstName: "Freddy", lastName: "Rincon", country: "Colombia", clubs: ["Santa Fe", "America de Cali", "Napoli", "Real Madrid", "Palmeiras", "Corinthians", "Santos", "Cruzeiro"], position: "Midfielder" },

{ firstName: "Ivan", lastName: "Cordoba", country: "Colombia", clubs: ["Atletico Nacional", "San Lorenzo", "Inter de Milan"], position: "Defender" },

{ firstName: "Mario", lastName: "Yepes", country: "Colombia", clubs: ["Cortuluá", "Deportivo Cali", "River Plate", "PSG", "Chievo", "AC Milan", "Atalanta", "San Lorenzo"], position: "Defender" },

{ firstName: "David", lastName: "Ospina", country: "Colombia", clubs: ["Atletico Nacional", "Nice", "Arsenal", "Napoli", "Al-Nassr"], position: "Goalkeeper" },

{ firstName: "Carlos", lastName: "Bacca", country: "Colombia", clubs: ["Barranquilla FC", "Junior", "Club Brugge", "Sevilla", "AC Milan", "Villarreal", "Granada"], position: "Forward" },

{ firstName: "Teofilo", lastName: "Gutierrez", country: "Colombia", clubs: ["Junior", "Trabzonspor", "Racing Club", "River Plate", "Sporting Lisbon", "Rosario Central", "Cali"], position: "Forward" },

{ firstName: "Victor", lastName: "Aristizabal", country: "Colombia", clubs: ["Atletico Nacional", "Valencia", "Sao Paulo", "Cruzeiro", "Puebla", "Queretaro"], position: "Forward" },

{ firstName: "Willington", lastName: "Ortiz", country: "Colombia", clubs: ["Millonarios", "Deportivo Cali", "America de Cali"], position: "Forward" },

{ firstName: "Leonel", lastName: "Alvarez", country: "Colombia", clubs: ["Atletico Nacional", "America de Cali", "Veracruz", "Pachuca", "Dallas Burn", "Quindio"], position: "Midfielder" },

{ firstName: "Arnoldo", lastName: "Iguaran", country: "Colombia", clubs: ["Millonarios", "Cucuta Deportivo", "Deportivo Cali"], position: "Forward" },

{ firstName: "Juan", lastName: "Pablo Angel", country: "Colombia", clubs: ["Atletico Nacional", "River Plate", "Aston Villa", "New York Red Bulls"], position: "Forward" },

{ firstName: "Jackson", lastName: "Martinez", country: "Colombia", clubs: ["Independiente Medellin", "Chiapas", "Porto", "Atletico Madrid", "Guangzhou Evergrande"], position: "Forward" },

{ firstName: "Luis", lastName: "Diaz", country: "Colombia", clubs: ["Barranquilla FC", "Junior", "Porto", "Liverpool", "Bayer Munich"], position: "Forward" },

{ firstName: "Adolfo", lastName: "Valencia", country: "Colombia", clubs: ["Santa Fe", "Bayern Munich", "Atletico Madrid", "Sao Paulo", "America de Cali"], position: "Forward" },

{ firstName: "Juan", lastName: "Guillermo Cuadrado", country: "Colombia", clubs: ["Independiente Medellin", "Udinese", "Fiorentina", "Chelsea", "Juventus", "Inter de Milan", "Atalanta"], position: "Midfielder" },

{ firstName: "Yerry", lastName: "Mina", country: "Colombia", clubs: ["Deportivo Pasto", "Santa Fe", "Palmeiras", "Barcelona", "Everton", "Fiorentina", "Cagliari"], position: "Defender" },

{ firstName: "Cristian", lastName: "Zapata", country: "Colombia", clubs: ["Deportivo Cali", "Udinese", "Villarreal", "AC Milan", "Genoa", "Atletico Nacional"], position: "Defender" },

{ firstName: "Oscar", lastName: "Cordoba", country: "Colombia", clubs: ["Millonarios", "America de Cali", "Boca Juniors", "Perugia", "Besiktas", "Millonarios"], position: "Goalkeeper" },

{ firstName: "Miguel", lastName: "Calero", country: "Colombia", clubs: ["Sporting Barranquilla", "Deportivo Cali", "Atletico Nacional", "Pachuca"], position: "Goalkeeper" },

{ firstName: "Edwin", lastName: "Cardona", country: "Colombia", clubs: ["Atletico Nacional", "Monterrey", "Boca Juniors", "Racing Club", "America de Cali"], position: "Midfielder" },

{ firstName: "Jefferson", lastName: "Lerma", country: "Colombia", clubs: ["Huila", "Levante", "Bournemouth", "Crystal Palace"], position: "Midfielder" },

{ firstName: "Abel", lastName: "Aguilar", country: "Colombia", clubs: ["Deportivo Cali", "Hercules", "Zaragoza", "Toulouse", "Sporting Lisbon"], position: "Midfielder" },

{ firstName: "Carlos", lastName: "Sanchez", country: "Colombia", clubs: ["River Plate (Uruguay)", "Valenciennes", "Fiorentina", "Aston Villa", "West Ham", "Santa Fe"], position: "Midfielder" },

{ firstName: "Luis", lastName: "Muriel", country: "Colombia", clubs: ["Deportivo Cali", "Granada", "Lecce", "Udinese", "Sampdoria", "Sevilla", "Atalanta", "Fiorentina"], position: "Forward" },

{ firstName: "Duvan", lastName: "Zapata", country: "Colombia", clubs: ["America de Cali", "Estudiantes", "Napoli", "Udinese", "Atalanta", "Torino"], position: "Forward" },

{ firstName: "Juan", lastName: "Fernando Quintero", country: "Colombia", clubs: ["Envigado", "Atletico Nacional", "Porto", "River Plate", "Shenzhen", "Junior", "Racing Club", "America de Cali"], position: "Midfielder" },

{ firstName: "Pablo", lastName: "Armero", country: "Colombia", clubs: ["America de Cali", "Palermo", "Napoli", "West Ham", "AC Milan"], position: "Defender" },

{ firstName: "Camilo", lastName: "Zuniga", country: "Colombia", clubs: ["Atletico Nacional", "Siena", "Napoli", "Watford"], position: "Defender" },

{ firstName: "Luis", lastName: "Perea", country: "Colombia", clubs: ["Atletico Nacional", "Atletico Madrid", "Cruz Azul"], position: "Defender" },

{ firstName: "Alberto", lastName: "Gamero", country: "Colombia", clubs: ["Union Magdalena", "Millonarios", "Envigado", "I. Medellin", "Unicosta"], position: "Midfielder" },

{ firstName: "Fabian", lastName: "Vargas", country: "Colombia", clubs: ["America de Cali", "Boca Juniors", "Gimnasia", "Atlas", "Millonarios", "Equidad"], position: "Midfielder" },

{ firstName: "Jorge", lastName: "Bermudez", country: "Colombia", clubs: ["Quindio", "America de Cali", "Boca Juniors", "Olympiacos F. C.", "Newell's Old Boys"], position: "Defender" },

{ firstName: "Wilmar", lastName: "Barrios", country: "Colombia", clubs: ["Deportes Tolima", "Boca Juniors", "Zenit"], position: "Midfielder" },

{ firstName: "Juan", lastName: "Arango", country: "Colombia", clubs: ["Once Caldas", "America de Cali"], position: "Midfielder" },

{ firstName: "Carlos", lastName: "Pibe Valderrama", country: "Colombia", clubs: ["Union Magdalena", "Millonarios", "Deportivo Cali", "Montpellier", "Real Valladolid", "Junior", "Tampa Bay Mutiny", "Miami Fusion", "Colorado Rapids"], position: "Midfielder" },

{ firstName: "Hernan", lastName: "Dario Gomez", country: "Colombia", clubs: ["Atletico Nacional", "Deportivo Pereira"], position: "Midfielder" },

{ firstName: "Alvaro", lastName: "Montero", country: "Colombia", clubs: ["Cucuta Deportivo", "Tolima", "Millonarios"], position: "Goalkeeper" },

{ firstName: "Sebastian", lastName: "Villa", country: "Colombia", clubs: ["Deportes Tolima", "Boca Juniors", "Beroe", "Independiente Rivadavia"], position: "Forward" },

{ firstName: "Jhon", lastName: "Arias", country: "Colombia", clubs: ["Patriotas", "Santa Fe", "America de Cali", "Fluminense", "Wolverhampton"], position: "Midfielder" },

{ firstName: "Mateus", lastName: "Uribe", country: "Colombia", clubs: ["Envigado", "Atletico Nacional", "Club America (Mexico)", "Porto", "Al-Sadd"], position: "Midfielder" },

{ firstName: "Stefan", lastName: "Medina", country: "Colombia", clubs: ["Atletico Nacional", "Monterrey"], position: "Defender" },

{ firstName: "Santiago", lastName: "Arias", country: "Colombia", clubs: ["La Equidad", "Sporting CP", "PSV", "Atletico Madrid", "Bayer Leverkusen", "Granada"], position: "Defender" },

{ firstName: "Daniel", lastName: "Munoz", country: "Colombia", clubs: ["Atletico Nacional", "Genk", "Crystal Palace"], position: "Defender" },

{ firstName: "Luis", lastName: "Sinisterra", country: "Colombia", clubs: ["Once Caldas", "Feyenoord", "Leeds United", "Bournemouth"], position: "Forward" },

{ firstName: "Jhon", lastName: "Cordoba", country: "Colombia", clubs: ["Envigado", "Espanyol", "Granada", "Koln", "Krasnodar"], position: "Forward" },

{ firstName: "Rafael", lastName: "Santos Borre", country: "Colombia", clubs: ["Deportivo Cali", "Atletico Madrid", "Villarreal", "River Plate", "Eintracht Frankfurt", "Werder Bremen"], position: "Forward" },

{ firstName: "Juan", lastName: "Zapata", country: "Colombia", clubs: ["Envigado", "Atalanta"], position: "Midfielder" },

{ firstName: "Alexis", lastName: "Henriquez", country: "Colombia", clubs: ["Once Caldas", "Atletico Nacional"], position: "Defender" },

{ firstName: "Felipe", lastName: "Aguilar", country: "Colombia", clubs: ["Atletico Nacional", "Santos", "Lanus"], position: "Defender" },

{ firstName: "Juan", lastName: "Carlos Osorio", country: "Colombia", clubs: ["Once Caldas"], position: "Midfielder" },

{ firstName: "Victor", lastName: "Cantillo", country: "Colombia", clubs: ["Junior", "Corinthians", "Huracan"], position: "Midfielder" },

{ firstName: "Helibelton", lastName: "Palacios", country: "Colombia", clubs: ["Deportivo Cali", "Club Brugge", "Elche", "Sport Recife"], position: "Defender" },

{ firstName: "Johan", lastName: "Mojica", country: "Colombia", clubs: ["Rayo Vallecano", "Valladolid", "Girona", "Elche", "Villarreal", "Osasuna"], position: "Defender" },

{ firstName: "Oscar", lastName: "Murillo", country: "Colombia", clubs: ["Atletico Nacional", "Pachuca", "Atlas"], position: "Defender" },

{ firstName: "Jairo", lastName: "Moreno", country: "Colombia", clubs: ["Envigado", "León"], position: "Defender" },

{ firstName: "Dorlan", lastName: "Pabon", country: "Colombia", clubs: ["Envigado", "Atletico Nacional", "Parma", "Real Betis", "Monterrey"], position: "Forward" },

{ firstName: "Michael", lastName: "Rangel", country: "Colombia", clubs: ["Alianza Petrolera", "Junior", "America de Cali", "Santafe", "Deportes Tolima", "Bucaramanga", "Llaneros"], position: "Forward" },

{ firstName: "Andres", lastName: "Cadavid", country: "Colombia", clubs: ["Envigado","America de Cali", "Atletico Nacional", "Millonarios", "Independiente Medellin"], position: "Defender" },


{ firstName: "Yesus", lastName: "Cabrera", country: "Colombia", clubs: ["Equidad", "Real Cartagena", "Deportes Tolima","America de Cali", "Deportivo Pasto","Once Caldas", "Junior"], position: "Midfielder" },


{ firstName: "Kevin", lastName: "Velasco", country: "Colombia", clubs: ["Deportivo Cali", "Puebla"], position: "Forward" },

{ firstName: "Jorman", lastName: "Campuzano", country: "Colombia", clubs: ["Deportes Tolima", "Boca Juniors"], position: "Midfielder" },

{ firstName: "Cristian", lastName: "Borja", country: "Colombia", clubs: ["Tolima", "Sporting CP", "Braga", "Alanyaspor", "River Plate"], position: "Defender" },

{ firstName: "Dairon", lastName: "Asprilla", country: "Colombia", clubs: ["Alianza Petrolera", "Portland Timbers"], position: "Forward" },



{ firstName: "Andres", lastName: "Ibarguen", country: "Colombia", clubs: ["Atletico Nacional", "America", "Santos Laguna"], position: "Forward" },

{ firstName: "Yimmi", lastName: "Chará", country: "Colombia", clubs: ["Deportes Tolima", "Junior", "Atletico Mineiro", "Portland Timbers"], position: "Midfielder" },

{ firstName: "Albeiro", lastName: "Usuriaga", country: "Colombia", clubs: ["Atletico Nacional", "America de Cali", "Independiente", "Independiente Santa Fe", "Barcelona SC"], position: "Forward" },

{ firstName: "Andres", lastName: "Escobar", country: "Colombia", clubs: ["Young Boys", "Atletico Nacional"], position: "Defender" },

{ firstName: "Carlos el chontico", lastName: "Herrera", country: "Colombia", clubs: ["Millonarios", "Atletico Nacional", "Deportivo Cali"], position: "Midfielder" },

{ firstName: "Wilson", lastName: "Perez", country: "Colombia", clubs: ["Junior", "America de Cali", "Unicosta", "Independiente Medellin", "Millonarios"], position: "Defender" },

{ firstName: "Wilson", lastName: "Cabrera", country: "Colombia", clubs: ["Santa Fe","America de Cali","Independiente","Millonarios", "D. Tolima"], position: "Midfielder" },

{ firstName: "Alexis", lastName: "Mendoza", country: "Colombia", clubs: ["America de Cali", "Junior"], position: "Defender" },

{ firstName: "Alexis", lastName: "Garcia", country: "Colombia", clubs: ["Once Caldas", "Atletico Nacional"], position: "Midfielder" },


{ firstName: "Victor", lastName: "Pacheco - pachequito", country: "Colombia", clubs: ["Junior", "Independiente Medellin", "Atlante", "America de Cali"], position: "Midfielder" },

{ firstName: "Jorge", lastName: "Rendon", country: "Colombia", clubs: ["Millonarios", "Deportivo Pasto"], position: "Midfielder" },

{ firstName: "Alex", lastName: "Escobar", country: "Colombia", clubs: ["America de Cali", "Mineiro","LDU Quito","Millonarios"], position: "Forward" },

{ firstName: "Macnelly", lastName: "Torres", country: "Colombia", clubs: ["Junior","Cucuta Deportivo","Colo-Colo", "Atletico Nacional", "Al-Shabab" ], position: "Midfielder" },

{ firstName: "McAllister", lastName: "Silva", country: "Colombia", clubs: ["Bogota FC","Deportes Tolima", "Millonarios"], position: "Midfielder" },

{ firstName: "Gerardo", lastName: "Bedoya", country: "Colombia", clubs: ["Deportivo Cali","Atletico Nacional", "Racing Club", "Millonarios", "Santafe"], position: "Midfielder" }


];


/*******************************************************
 * GAME STATE VARIABLES
 * -----------------------------------------------------
 * These variables track the current state of the game.
 *******************************************************/

// Player currently being guessed
var currentPlayer;

// Number of hints already used in this round
var usedHints = 0;

// Maximum hints allowed before losing
var maxHints = 6;

// Player's total score across rounds
var score = 0;

var clubHintIndex = 0;
/*******************************************************
 * AUTOCOMPLETE / SUGGESTIONS LOGIC
 * -----------------------------------------------------
 * Provides live suggestions while typing a name.
 *******************************************************/
// Reference to the suggestions <ul> element
var suggestionsBox = document.getElementById("suggestions");

// Listen to every keystroke inside the input field
document.getElementById("guessInput").addEventListener("input", function () {

    // Convert input to lowercase for case-insensitive matching
    var value = this.value.toLowerCase();

    // Clear previous suggestions
    suggestionsBox.innerHTML = "";

    // If input is empty, do nothing
    if (!value) return;

    // Loop through all players
    players.forEach(p => {

        // Check if input matches first name OR last name
        if (
            p.firstName.toLowerCase().includes(value) ||
            p.lastName.toLowerCase().includes(value)
        ) {
            // Create a new suggestion item
            var li = document.createElement("li");
            li.textContent = p.firstName + " " + p.lastName;

            // Basic inline styling for usability
            li.style.padding = "10px";
            li.style.cursor = "pointer";

            // When user clicks a suggestion:
            li.onclick = function () {
                document.getElementById("guessInput").value = this.textContent;
                suggestionsBox.innerHTML = "";
            };

            // Add suggestion to the list
            suggestionsBox.appendChild(li);
        }
    });
});


/*******************************************************
 * GAME FLOW FUNCTIONS
 * -----------------------------------------------------
 * Controls round start, hints, guesses, and results.
 *******************************************************/

/**
 * Starts a new round:
 * - Randomly selects a player
 * - Resets hints and UI
 * - Shows game screen
 */

function startNewRound() {
    currentPlayer = players[Math.floor(Math.random() * players.length)];
    usedHints = 0;
    clubHintIndex = 0; // reset club order

    document.getElementById("hintsContainer").innerHTML = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("hintCounter").textContent = "Pistas usadas: 0 / " + (maxHints - 1);

    document.getElementById("gameScreen").classList.remove("hidden");
    document.getElementById("resultScreen").classList.add("hidden");
}


/**
 * Reveals a hint based on requested type:
 * - country
 * - position
 * - club (from club list)
 */

function showHint(type) {

    // If max hints reached, player loses automatically
    if (usedHints > maxHints) {
        showResult(false);
        return;
    }
    let text = "";

    if (type === "country") text = "Pais: " + currentPlayer.country;
    if (type === "position") text = "Posicion: " + currentPlayer.position;
    if (type === "club") {
        // Always show clubs in order
        text = "Club: " + currentPlayer.clubs[clubHintIndex];

        // Move to next club, but never go out of bounds
        if (clubHintIndex < currentPlayer.clubs.length - 1) {
            clubHintIndex++;
        }
    }

    // Create visual hint element
    let div = document.createElement("div");
    div.className = "hint";
    div.textContent = text;

    document.getElementById("hintsContainer").appendChild(div);

    // Update hint counter
    usedHints++;
    document.getElementById("hintCounter").textContent =
        "Hints used: " + usedHints + " / " + (maxHints - 1);

    // Auto-lose when last hint is used
    if (usedHints === maxHints)
        setTimeout(() => showResult(false), 500);
}


/**
 * Checks the player's guess:
 * - Accepts first name, last name, or full name
 * - Case-insensitive
 */
function submitGuess() {
    let guess = document.getElementById("guessInput").value.toLowerCase().trim();
    let fullName = (currentPlayer.firstName + " " + currentPlayer.lastName).toLowerCase();

    if (!guess){
        showResult(false);
    };

    if (
        guess === fullName ||
        guess === currentPlayer.firstName.toLowerCase() ||
        guess === currentPlayer.lastName.toLowerCase()
    ) {
        // Correct guess
        score++;
        document.getElementById("score").textContent = score;
        showResult(true);
    } else {
        // Wrong guess — clear input
        showResult(false);
        //document.getElementById("guessInput").value = "";
    }
}


/**
 * Displays the result screen:
 * - Win: celebration + name
 * - Loss: reveal correct player
 */
function showResult(won) {
    document.getElementById("gameScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    let fullName = currentPlayer.firstName + " " + currentPlayer.lastName;

    if (won) {
        resultEmoji.textContent = "🎉";
        resultTitle.textContent = "Correcto!";
        resultTitle.className = "result-title win";
        resultText.innerHTML = `Era <span class="player-name">${fullName}</span>`;
        resultInfo.textContent = `Pistas usadas: ${usedHints}`;
    } else {
        resultEmoji.textContent = "😔";
        resultTitle.textContent = "No tienes mas pistas!";
        resultTitle.className = "result-title lose";
        resultText.innerHTML = `El Jugador era <span class="player-name">${fullName}</span>`;
        resultInfo.textContent = "";
    }
}


/*******************************************************
 * INITIALIZATION
 * -----------------------------------------------------
 * Starts the first round automatically when page loads.
 *******************************************************/
startNewRound();
