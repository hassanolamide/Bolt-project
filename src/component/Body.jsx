import { useNavigate } from 'react-router-dom';

const Body = () => {

    const navigate = useNavigate();
  
    const handleClick = () => {
      navigate('login'); 
    };
  
  return (
    <div>
      <div  className="bod  justify-center items-center flex-1 ">
      <h1 className="text-center w-[40%]">DESIGN AND IMPLEMENTATION OF A WEB BASED CFRIME REPORTING SYSTEM</h1>
      <p>Report  Crime Easily and Securely</p>
      <div>
      <button>Report a crime</button>
      <button type="button" onClick={handleClick}>
          Login to Dashboard
        </button>
      </div>
    </div>
    <div className="sad">
      <div className="sidebar">
      <h3>Saddaad</h3>
      <ul>
        <li><a href="">Dashboard</a></li>
        <li><a href="">Report a crime</a></li>
        <li><a href="">My reports</a></li>
        <li><a href="">AProfile setting</a></li>
        <li><a href="">Logout</a></li>
      </ul>
      </div>
      <div className="main">
        <h2>  Crime Report Form</h2>
        <div className="card-container">
          <div className="card">
            <div className="icon-box"></div>
            <h3>Quick <br /> Crime Reporting</h3>
            <p>Description</p>

          </div>
          <div className="card">
            <div className="icon-box"></div>
            <h3>Anonumous <br /> Reporting</h3>
            <p>Description</p>

          </div>
          <div className="card">
            <div className="icon-box"></div>
            <h3>Track <br />Report status</h3>
            <p>Description</p>

          </div>
        </div>
      </div>
    </div>
    <div className="dash">
    
    <aside className="side">
      <h2>Dashboard</h2>
      <p>Repursa*crin--</p>
      <label htmlFor="crimeType">Crime Type</label>
      <select id="crimeType">
        <option> Select Type</option>
        <option> Theft</option>
        <option> Fraud</option>
        <option> Assault</option>
      </select>

      <label htmlFor="description">Description</label>
      <textarea id="description" placeholder="Enter details..."></textarea>
      <p className="up">Upload Evidence</p>
      <button className="submit-btn">Submit</button>
    </aside>

    <main className="main-content">
      <section className="report-summary">
        <h2>Recent Roaten</h2>
        <div className="buttons">
          <button>Total report filed</button>
          <button>Reports under review</button>
          <button>Closed reports</button>
        </div>
      </section>
      <section className="recent-table">
        <h3>Recent</h3>
        <table>
          <thead>
            <tr>
              <th>Report ID</th>
              <th>User</th>
              <th>Crime type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#001</td>
              <td>John Doe</td>
              <td>Theft</td>
              <td>Under Review</td>
            </tr>
          </tbody>
          <tbody>
            <tr>
              <td>#002</td>
              <td>Bola Adewale</td>
              <td>Assault </td>
              <td>Succesful</td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="admin-dashboard">
        <h3>Admin Dashboard</h3>
        <div className="admin-buttons">
          <button>Dashboard</button>
          <button>Manage Reports</button>
          <button>Manage Users</button>
        </div>
        <div className="admin-widgets">
          <div className="widget">[widget 1]</div>
          <div className="widget">[widget 2]</div>
          <div className="widget">[widget 3]</div>
        </div>
      </section>
    </main>
    </div>
    </div>
  );
};

export default Body;
