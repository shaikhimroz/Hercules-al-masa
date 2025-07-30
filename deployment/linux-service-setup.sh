#!/bin/bash
# Hercules SFMS Linux Service Setup

echo "Setting up Hercules SFMS as systemd service..."

# Create systemd service file
sudo tee /etc/systemd/system/hercules-sfms.service > /dev/null <<EOF
[Unit]
Description=Hercules SFMS - Smart Factory Management System
After=network.target postgresql.service

[Service]
Type=simple
User=$USER
WorkingDirectory=/opt/hercules-sfms
Environment="NODE_ENV=production"
Environment="DATABASE_URL=postgresql://hercules_user:password@localhost:5432/hercules_sfms"
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=10

# Logging
StandardOutput=append:/var/log/hercules-sfms/output.log
StandardError=append:/var/log/hercules-sfms/error.log

[Install]
WantedBy=multi-user.target
EOF

# Create log directory
sudo mkdir -p /var/log/hercules-sfms
sudo chown $USER:$USER /var/log/hercules-sfms

# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable hercules-sfms
sudo systemctl start hercules-sfms

echo "Service installed successfully!"
echo "Check status: sudo systemctl status hercules-sfms"
echo "View logs: sudo journalctl -u hercules-sfms -f"