
<!doctype html><html><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Order</title><link rel="stylesheet" href="style.css"></head>
<body>
<h1>Order Online</h1>
<div class="card">
<label>Name</label><input>
<label>Phone</label><input>
<label>Pickup Date</label><input type="date">
<label>Pickup Time</label><input type="time">
<h3>Menu</h3>
<label>Mango Sticky Rice (Small)</label><input id="m1" type="number" min="0" value="0">
<label>Mango Sticky Rice (Large)</label><input id="m2" type="number" min="0" value="0">
<label>Thai Tea</label><input id="tea" type="number" min="0" value="0">
<label>Street Corn</label><input id="corn" type="number" min="0" value="0">
<label>Flan</label><input id="flan" type="number" min="0" value="0">
<p id="total">Total: $0</p>
<button class="btn" onclick="checkout()">Proceed to Payment</button>
</div>
<script src="script.js"></script>
</body></html>
