import './App.css';

function App() {

  const handleSubmit = (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let comment = document.getElementById("comment").value;

    document.getElementById("outputMessage").innerHTML = `
      <h3>Thank Your Message</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Comment:</strong> ${comment}</p>
    `;
  };

  return (
    <>
      <header className="bg-primary">
        <div className="container">
            <nav class="navbar navbar-dark bg-primary">            <div className="container-fluid">
              <a className="navbar-brand" href="#">
                My Bootstrap App
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNavDarkDropdown"
                aria-controls="navbarNavDarkDropdown"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div
                className="collapse navbar-collapse"
                id="navbarNavDarkDropdown"
              >
                <ul className="navbar-nav">
                  <li className="nav-item dropdown">
                    <button
                      className="btn btn-dark dropdown-toggle"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Menu
                    </button>
                    <ul className="dropdown-menu dropdown-menu-dark">
                      <li>
                        <a className="dropdown-item" href="#">
                          Me
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          About Me
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="#">
                          Leave a Message
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </header>
      <div className="container">
        <div className="row wrapperContent">
          <aside className="col-sm-4 col-md-3 bg-warning p-3">
            <img
              src="/image/rana.jpeg"
              alt="Profile"
              className="img-fluid"
            />
            <h1 className="text-center">Hello, I'm Rana!</h1>
            <p className="text-center">
              Welcome to my Bootstrap App
            </p>
            <section id="Interests">
              <h3>Interests in...</h3>
              <div className="pie-chart">
                <div className="label l1">
                  <span>English</span>
                </div>
                <div className="label l2">
                  <span>Ms.Office</span>
                </div>
                <div className="label l3">
                  <span>HTML</span>
                </div>
                <div className="label l4">
                  <span>CSS</span>
                </div>
                <div className="label l5">
                  <span>JS</span>
                </div>
              </div>
            </section>
            <br />
            <section id="Contact">
              <h3>Contact Me</h3>
              <div>
                <p>
                  Email :
                  <a href="mailto:ranasalsa@gmail.com" class="link-danger">
                    ranasalsa@gmail.com
                  </a>
                </p>
                <p>
                  LinkedIn :
                  <a href="https://www.linkedin.com/in/ranasalsabila/" class="link-danger">
                    Rana Salsabila
                  </a>
                </p>
                <p>
                  Instagram :
                  <a href="https://www.instagram.com/ranasalsabila/" class="link-danger">
                    @ranasalsabila
                  </a>
                </p>
              </div>
            </section>
          </aside>
          <main className="col-sm-8 col-md-6 bg-light p-3">
            <h2>About Me</h2>
            <p>
              Hi! Let me introduce myself, my name is Rana. I currently
              work for a BUMN company in the aviation sector. I am a wife
              and mother of a young son. I am currently developing my
              skills in front-end web development.
            </p>
            <br />
            <table border="1" className="table-1">
              <thead>
                <tr>
                  <th>School Name</th>
                  <th>Year Entered</th>
                  <th>Year Graduated</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SD Islam Al-Azhar 21 Pontianak</td>
                  <td>2004</td>
                  <td>2010</td>
                </tr>
                <tr>
                  <td>SMP Islam Al-Azhar 21 Pontianak</td>
                  <td>2010</td>
                  <td>2013</td>
                </tr>
                <tr>
                  <td>SMA Islam Al-Azhar 21 Pontianak</td>
                  <td>2013</td>
                  <td>2016</td>
                </tr>
                <tr>
                  <td>Universitas Tanjungpura</td>
                  <td>2016</td>
                  <td>2020</td>
                </tr>
              </tbody>
            </table>
            <br />
            <section id="Experience">
              <h3>Experience at...</h3>
              <ul>
                <li>
                  Bidang Agama Osis SMP Islam Al-Azhar 17 Pontianak
                  Periode Tahun 2011
                </li>
                <li>
                  Sekretaris Umum Paskibra SMA Negeri 3 Pontianak
                  Periode Tahun 2014-2015
                </li>
                <li>
                  Sekretaris Serikat Karyawan AirNav Periode Tahun
                  2019-2022
                </li>
                <li>
                  Sekretaris Serikat Karyawan AirNav Periode Tahun
                  2023-2025
                </li>
              </ul>
            </section>
          </main>
          <div className="col-sm-12 col-md-3 bg-light p-3">
            <h2>Leave a Message</h2>
            <p>Feel free to leave a message for me!</p>
            <section id="Comments">
              <div className="message-wrapper">
                <form id="formComment" onSubmit={handleSubmit}>
                  <table border="1" className="table-2">
                    <tbody>
                      <tr>
                        <td>Name</td>
                        <td>:</td>
                        <td>
                          <input
                            type="text"
                            id="name"
                            placeholder="Your Name..."
                            required
                          />
                        </td>
                      </tr>
                      <tr>
                        <td>Email</td>
                        <td>:</td>
                        <td>
                          <input
                            type="email"
                            id="email"
                            placeholder="Your Email..."
                            required
                          />
                        </td>
                      </tr>
                      <tr>
                        <td>Comment</td>
                        <td>:</td>
                        <td>
                          <textarea
                            id="comment"
                            placeholder="Your Comment..."
                            required
                          ></textarea>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan="3" style={{ textAlign: 'center' }}>
                          <button type="submit" id="submit-btn">
                            Submit
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </form>
                <div
                id="outputMessage"
                  className="output-container"
                ></div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <footer className="bg-primary text-white mt-5">
        <div className="container p-5">
          <p className="text-center mb-0">
            Copyright © 2024 My Bootstrap App.
            All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;