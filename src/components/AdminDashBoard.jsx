import { useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";

function AdminDashBoard() {
    const navigate = useNavigate();
    const hasRedirected = useRef(false);
    const role = localStorage.getItem("role");

    useEffect(() => {
        if ((!role || role !== "admin") && !hasRedirected.current) {
            hasRedirected.current = true;
            alert("You Do Not Have Permission to Access This Page");
            navigate("/");
        }
    }, [navigate, role]);

    return (
        <>
            <div className="admin-dashboard">
                <div className="dashboard-content">
                    <h2 className="dashboard-heading">✨ Welcome to the Admin Dashboard ✨</h2>
                    <p className="dashboard-subtext">Manage your platform with these quick actions</p>

                    {role === "admin" && (
                        <div className="action-grid">
                            <Link to="/admin" className="action-card">
                                <div className="card-icon">🏠</div>
                                <h3>Admin Home</h3>
                                <p>Return to dashboard overview</p>
                            </Link>
                            
                            <Link to="/addCategory" className="action-card">
                                <div className="card-icon">📂</div>
                                <h3>Add Category</h3>
                                <p>Create new content categories</p>
                            </Link>
                            
                            <Link to="/addSubject" className="action-card">
                                <div className="card-icon">📚</div>
                                <h3>Add Subject</h3>
                                <p>Add new subjects to the system</p>
                            </Link>
                            
                            <Link to="/allSubject" className="action-card">
                                <div className="card-icon">🔍</div>
                                <h3>All Subjects</h3>
                                <p>View and manage all subjects</p>
                            </Link>
                            
                            <Link to="/addchapter" className="action-card">
                                <div className="card-icon">📝</div>
                                <h3>Add Chapter</h3>
                                <p>Create new chapters for subjects</p>
                            </Link>
                            
                            <Link to="/approvePayment" className="action-card">
                                <div className="card-icon">💰</div>
                                <h3>Approve Payments</h3>
                                <p>Manage user payment approvals</p>
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
                .admin-dashboard {
                    min-height: 100vh;
                    background-image: url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
                    background-size: cover;
                    background-position: center;
                    background-attachment: fixed;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    position: relative;
                }
                
                .admin-dashboard::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.7);
                    z-index: 0;
                }
                
                .dashboard-content {
                    position: relative;
                    z-index: 1;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border-radius: 20px;
                    padding: 2rem;
                    width: 90%;
                    max-width: 1200px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                
                .dashboard-heading {
                    color: #fff;
                    text-align: center;
                    margin-bottom: 1rem;
                    font-size: 2.5rem;
                    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
                }
                
                .dashboard-subtext {
                    color: rgba(255, 255, 255, 0.8);
                    text-align: center;
                    margin-bottom: 2rem;
                    font-size: 1.2rem;
                }
                
                .action-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1.5rem;
                    margin-top: 2rem;
                }
                
                .action-card {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    padding: 1.5rem;
                    text-align: center;
                    color: white;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(5px);
                }
                
                .action-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255, 255, 255, 0.2);
                    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
                }
                
                .card-icon {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                }
                
                .action-card h3 {
                    margin: 0.5rem 0;
                    font-size: 1.3rem;
                }
                
                .action-card p {
                    margin: 0;
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 0.9rem;
                }
                
                @media (max-width: 768px) {
                    .dashboard-heading {
                        font-size: 2rem;
                    }
                    
                    .action-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </>
    );
}

export default AdminDashBoard;