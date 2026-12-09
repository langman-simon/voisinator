## linux temporary tcp rules add command

sudo ufw allow in on wlo1 from 172.1.2.123 to any port 3001 proto tcp;sudo ufw allow in on wlo1 from 172.1.2.123 to any port 8081 proto tcp

## linux temporary tcp rules remove command

sudo ufw delete allow in on wlo1 from 172.1.2.123 to any port 8081 proto tcp;sudo ufw delete allow in on wlo1 from 172.1.2.123 to any port 3001 proto tcp
