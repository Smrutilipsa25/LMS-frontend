import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './PurchaseVideo.css';

function PurchaseVideo() {
    const { subjectId } = useParams();
    const [subject, setSubject] = useState(null);
    const [utrNumber, setUtrNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Get the logged-in userId from localStorage/session
    const userId = localStorage.getItem('id');

    useEffect(() => {
        fetchSubjectDetails();
    }, []);

    const fetchSubjectDetails = async () => {
        try {
            const res = await axios.get(`https://learning-management-system-backend-348o.onrender.com/api/singleSubject/${subjectId}`);
            setSubject(res.data);
        } catch (err) {
            console.error('Error fetching subject details', err);
        }
    };

    const handleSubmitPayment = async () => {
        if (!utrNumber.trim()) {
            alert("Please enter your UTR number");
            return;
        }
        try {
            setLoading(true);
            const res = await axios.post('https://learning-management-system-backend-348o.onrender.com/api/addPayment', {
                userId,
                subjectId,
                price: subject.price,
                utrNumber
            });

            if (res.data.success) {
                alert('✅ Payment submitted for verification. You will get access after admin approval.');
                setUtrNumber('');
            } else {
                setMessage('❌ Something went wrong.');
            }
        } catch (error) {
            console.error(error);
            setMessage('❌ Server error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="purchase-video">
            {subject ? (
                <>
                    <h2>Purchase Video: {subject.subjectName}</h2>
                    <p>{subject.description}</p>
                    <p><strong>Price:</strong> ₹{subject.price}</p>

                    {/* Subject Thumbnail */}
                    <img
                        src={`https://learning-management-system-backend-348o.onrender.com/subjects/${subject.thumbnail}`}
                        alt={subject.subjectName}
                        className="subject-thumbnail"
                    />

                    {/* QR Section */}
                    <h3>📱 Scan this QR to Pay</h3>
                    <img
                        src="/imagefile.png"
                        alt="PhonePe QR Code"
                        className="qr-image"
                    />
                    <div>URL: msmrutiranjan35@ibl</div>
                    {/* UTR Input */}
                    <div className="payment-form">
                        <label>Enter UTR Number after Payment:</label>
                        <input
                            type="text"
                            value={utrNumber}
                            onChange={(e) => setUtrNumber(e.target.value)}
                            placeholder="Enter UTR number"
                        />
                        <button onClick={handleSubmitPayment} disabled={loading}>
                            {loading ? "Submitting..." : "Submit Payment"}
                        </button>
                    </div>

                    {message && <p className="payment-message">{message}</p>}
                </>
            ) : (
                <p>Loading subject details...</p>
            )}
        </div>
    );
}

export default PurchaseVideo;
