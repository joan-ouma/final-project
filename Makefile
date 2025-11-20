BACKEND=backend
FRONTEND=frontend

.PHONY: install-backend install-frontend test-backend test-frontend test

install-backend:
	cd $(BACKEND) && npm install

install-frontend:
	cd $(FRONTEND) && npm install

test-backend:
	cd $(BACKEND) && npm test

test-frontend:
	cd $(FRONTEND) && npm test

test: test-backend test-frontend
