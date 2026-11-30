git ls-files | grep -E "^\.env$" || echo "Safe: .env is not tracked"
