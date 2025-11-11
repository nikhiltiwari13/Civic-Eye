import React from 'react';

const Guide = () => {
  return (
    <div className="container mt-4 mb-5">
      <h2 className="text-center fw-bold mb-4">Resources & Awareness Hub</h2>

      <div className="row gy-3">
        {/* ✅ Emergency Contacts */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📞 Emergency Contacts</h5>
              <ul>
                <li>
                  <strong>Police:</strong> 100
                </li>
                <li>
                  <strong>Ambulance:</strong> 108
                </li>
                <li>
                  <strong>Fire:</strong> 101
                </li>
                <li>
                  <strong>Women Helpline:</strong> 1091
                </li>
                <li>
                  <strong>Child Helpline:</strong> 1098
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ How to file complaints */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📝 How to File Complaints</h5>
              <ul>
                <li>Report via Civic-Eye portal</li>
                <li>Use Swachhata / Municipal app</li>
                <li>Visit your local municipal office</li>
                <li>Keep photos + address details ready</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ Waste Disposal Guidelines */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">♻ Waste Disposal Guidelines</h5>
              <ul>
                <li>Segregate waste: Wet | Dry | Hazardous</li>
                <li>Use designated dustbins</li>
                <li>Never burn dry waste</li>
                <li>Do not dump in open areas/roads</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ Road & Traffic Safety */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🚦 Road & Traffic Safety</h5>
              <ul>
                <li>Follow traffic signals</li>
                <li>Wear helmets/seatbelts</li>
                <li>No drunk driving</li>
                <li>Use zebra crossing / footpaths</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ Public Property Etiquette */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🏛 Public Property Etiquette</h5>
              <ul>
                <li>No scribbling or graffiti</li>
                <li>Keep public toilets clean</li>
                <li>Respect heritage sites</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ Government Schemes */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🏛 Government Schemes</h5>
              <ul>
                <li>Swachh Bharat Mission</li>
                <li>Smart City Mission</li>
                <li>AMRUT – Urban Development</li>
                <li>PM-Ayushman (Health)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ Useful Links */}
        <div className="col-md-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🔗 Useful Links</h5>
              <ul>
                <li>
                  <a
                    href="https://swachhbharatmission.gov.in"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Swachh Bharat Mission
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.mygov.in"
                    target="_blank"
                    rel="noreferrer"
                  >
                    MyGov Portal
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.india.gov.in"
                    target="_blank"
                    rel="noreferrer"
                  >
                    National Government Services
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guide;
