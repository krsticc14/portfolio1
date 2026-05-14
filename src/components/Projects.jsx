import bookdiary from "../assets/bookdiary.png";
import serbiaquiz from "../assets/serbiaquiz.png";
import weatherapp from "../assets/weatherapp.png";
import football from "../assets/football.png";

function Projects() {
    return (
        <section className="projects reveal" id="projects">
            <h2>My Projects</h2>
            
            <div className="projects-grid">
                <div className="project-card">
                    <img src={bookdiary} alt="Book Diary App" />
                    <h3> My First Project</h3>
                    <p>A book diary app that allows you to search for your favourite books and save them inside the app and also add notes about the book. Data is fetched from an API</p>
                    <p className="tech">Technologies used: HTML, CSS, Node.js + Express, EJS templates, PostgreSQL</p>

                    <div className="project-links">
                        <a href="https://book-diary-8888.onrender.com" target="_blank">Live Demo</a>
                        <a href="https://github.com/krsticc14/book-diary.git" target="_blank">GitHub repository</a>
                    </div>
                </div>

                <div className="project-card">
                    <img src={weatherapp} alt="Weather App" />
                    <h3> My Second Project</h3>
                    <p> This app showcases a current weather and also displays a 5-day forecast for a chosen city, you can also get current weather and a 5-day forecast for your location. Data is fetched from an API. </p>
                    <p className="tech">Technologies used: HTML, CSS, Node.js + Express, EJS templates</p>

                    <div className="project-links">
                        <a href="https://weather-app-u0ia.onrender.com" target="_blank">Live Demo</a>
                        <a href="https://github.com/krsticc14/weather-app.git" target="_blank">GitHub repository</a>
                    </div>
                </div>

                <div className="project-card">
                    <img src={serbiaquiz} alt="Serbia Quiz App" />
                    <h3> My Third Project</h3>
                    <p> A quiz app about my home country Serbia that contains 10 questions and every question has a 10 second timer. At the end of the quiz there is a final score screen.</p>
                    <p className="tech">Technologies used: HTML, CSS, React + Vite, JavaScript(ES6)</p>

                    <div className="project-links">
                        <a href="https://serbia-quiz-aleksandars-projects-a0d12082.vercel.app/" target="_blank">Live Demo</a>
                        <a href="https://github.com/krsticc14/serbia-quiz.git" target="_blank">GitHub repository</a>
                    </div>
                </div>

                <div className="project-card">
                    <img src={football} alt="Home of Football: Highlights App" />
                    <h3> My Fourth Project</h3>
                    <p> This app showcases football highlights from European best leagues. You can access the chosen league by chosing it from responsive navbar and also watch latest trending matches! Data is fetched from an API </p>
                    <p className="tech">Technologies used: HTML, CSS, React + Vite, JavaScript(ES6)</p>

                    <div className="project-links">
                        <a href="https://home-of-football-n1ak.vercel.app" target="_blank">Live Demo</a>
                        <a href="https://github.com/krsticc14/home-of-football.git" target="_blank">GitHub repository</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Projects;