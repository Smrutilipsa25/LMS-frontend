import React from 'react';
import './HomePage.css';

function HomePage() {
    return (
        <div className="home-container">
            <header className="hero-section">
                <div className="hero-text">
                    <h1>Welcome to LMS</h1>
                    <p>We can provide better guidance to improve your skills</p>
                </div>
            </header>

            <section className="features-section">
                <h2>What We Offer</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <h3>Expert Trainers</h3>
                        <p>Learn from industry professionals with hands-on experience.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Flexible Learning</h3>
                        <p>Access courses anytime, anywhere at your own place.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Interactive Modules</h3>
                        <p>Engaging video content, quizzes, and assignments.</p>
                    </div>
                </div>
            </section>

            <section className="call-to-action">
                <h2>Join Thousands of Learners</h2>
                <p>Start your learning journey with us today!</p>
                <a href="/login" className="cta-button">Login Now</a>
            </section>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()}  Learning Management System. Created By Dr Smrutiranjan Mallick</p>
            </footer>
        </div>
    );
}

export default HomePage;
