import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Body = () => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('login');
    };

    const [reports, setReports] = useState([
        { id: '#001', user: 'John Doe', crime: 'Theft', status: 'Under Review' },
        { id: '#002', user: 'Bola Adewale', crime: 'Assault', status: 'Succesful' },
    ]);
    const [userName, setUserName] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [crimeType, setCrimeType] = useState('Select Type');
    const [description, setDescription] = useState('');

    const handleSubmit = () => {
        const newReportId = `#${String(reports.length + 1).padStart(3, '0')}`;
        const userDisplayName = isAnonymous ? 'Anonymous' : (userName || 'Anonymous');
        const newReport = {
            id: newReportId,
            user: userDisplayName,
            crime: crimeType,
            status: 'Under Review',
        };

        setReports([...reports, newReport]);
        // Reset form inputs after submission
        setUserName('');
        setIsAnonymous(false);
        setCrimeType('Select Type');
        setDescription('');
    };

    return (
        <div>
            <div className="bod justify-center items-center flex-1 ">
                <h1 className="text-center w-[40%]">DESIGN AND IMPLEMENTATION OF A WEB BASED CFRIME REPORTING SYSTEM</h1>
                <p>Report Crime Easily and Securely</p>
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
                    <h2>Crime Report Form</h2>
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
    <label htmlFor="userName">Your Name</label>
    <input
        id="userName"
        type="text"
        placeholder="Enter your name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        disabled={isAnonymous}
    />
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '10px' }}>
        <input
            id="anonymous"
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
        />
        <label htmlFor="anonymous">Stay Anonymous</label>
    </div>

    <label htmlFor="crimeType">Crime Type</label>
    <select
        id="crimeType"
        value={crimeType}
        onChange={(e) => setCrimeType(e.target.value)}
    >
        <option>Select Type</option>
        <option>Theft</option>
        <option>Fraud</option>
        <option>Assault</option>
    </select>

    <label htmlFor="description">Description</label>
    <textarea
        id="description"
        placeholder="Enter details..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
    ></textarea>
    <p className="up">Upload Evidence</p>
    {/* This is the new input field for file uploads */}
    <input
        type="file"
        id="evidence-upload"
        name="evidence"
        accept="image/*,video/*"
        style={{ marginBottom: '15px' }}
    />
    <button className="submit-btn" onClick={handleSubmit}>
        Submit
    </button>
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
                                {reports.map((report, index) => (
                                    <tr key={index}>
                                        <td>{report.id}</td>
                                        <td>{report.user}</td>
                                        <td>{report.crime}</td>
                                        <td>{report.status}</td>
                                    </tr>
                                ))}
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