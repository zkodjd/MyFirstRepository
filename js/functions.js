class Goods{
	constructor(name,type,price,imageURL,key)
	{
		this.name = name;
		this.type = type;
		this.price = price;
		this.imageURL = imageURL;
		this.key = key;
	}
	}
function initProducts()
{
	var GoodsArr = JSON.parse(localStorage.getItem('GoodsArr')) || [];
	if(GoodsArr.length===0){
		var Good0 = new Goods("iPhone 12 128G 国行 99新","数码电子","2999","数码电子1.jpg_.webp",0);
		var Good1 = new Goods("MacBook Pro 2020 13寸 16G","数码电子","6999","数码电子2.jpg_.webp",0);
		var Good2 = new Goods("AirPods Pro 二代 全新未拆","数码电子","1299","数码电子3.jpg_.webp",0);
		var Good3 = new Goods("索尼PS5游戏机 双手柄套装","数码电子","3299","数码电子4.jpg_.webp",0);
		var Good4 = new Goods("Kindle Paperwhite 4 32G","数码电子","3299","数码电子5.jpg_.webp",0);
		var Good5 = new Goods("大疆DJI Mini 2 航拍无人机","数码电子","2499","数码电子6.jpg_.webp",0);
		var Good6 = new Goods("九成新格力美的二手空调挂机","家用电器","320","家用电器1.jpg_.webp",0);
		var Good7 = new Goods("二手海尔洗衣机全自动洗衣机","家用电器","77","家用电器2.jpg_.webp",0);
		var Good8 = new Goods("全新国风三件套S码","服饰鞋包","22.8","服饰鞋包1.jpg_.webp",0);
		var Good9 = new Goods("全新正品耐克大腰包型号BA5751-010","服饰鞋包","39.90","服饰鞋包2.jpg_.webp",0);
		var Good10 = new Goods("Nike SB Dunk红外线灰橙配色九成新","服饰鞋包","745.84","服饰鞋包3.jpg_.webp",0);
		var Good11 = new Goods("全新近代史 2023版中国近现代史纲要","图书教材","5.8","图书教材1.jpg_.webp",0);
		var Good12 = new Goods("2024年新书高等数学上下两册精选750题","图书教材","34.8","图书教材2.jpg_.webp",0);
		var Good13 = new Goods("南昌绿地悦澜湾桌子九成新","家具家居","25","家具家居1.jpg_.webp",0);
		var Good14 = new Goods("麻将靠背椅奶油风梳妆化妆椅","家具家居","30","家具家居2.jpg_.webp",0);
		var Good15 = new Goods("骑行眼镜户外运动全新","运动户外","14.5","户外运动1.jpg_.webp",0);
		var Good16 = new Goods("洛克猩球运动水杯","运动户外","90","户外运动2.jpg_.webp",0);
		var Good17 = new Goods("黛珂多重亮护素颜乳10号","美妆个护","23.8","美妆个护1.jpg_.webp",0);
		var Good18 = new Goods("玫珂菲高清控油定妆轻烟蜜粉","美妆个护","45","美妆个护2.jpg_.webp",0);
		GoodsArr = [Good0,Good1,Good2,Good3,Good4,Good5,Good6,Good7,Good8,Good9,Good10,Good11,Good12,Good13,Good14,Good15,Good16,Good17,Good18];
		localStorage.setItem('GoodsArr', JSON.stringify(GoodsArr));
	}
}
function initUsers(){
	var user = JSON.parse(localStorage.getItem('user')) || [];
	if(user.length===0){
		var user = [
			["张三","123",""],
			["李四","234",""],
			["王五","345",""]
		]
		localStorage.setItem('user',JSON.stringify(user));
	}
}
function showUsername(){
	var showUsername = document.getElementById("showUsername");
	var currentuser = JSON.parse(localStorage.getItem('currentuser')) || [];
	showUsername.innerHTML=currentuser[0]+",欢迎您";
}
function check(){
	var username = document.getElementById("username");
	var password = document.getElementById("password");
	const users = JSON.parse(localStorage.getItem('user')) || [];
	var found = false;
	for (let user of users){
		if(user[0]==username.value&&user[1]==password.value){
			found = true;
			localStorage.setItem('currentuser',JSON.stringify(user));
			window.location.href="index.html";
		}
	}
	if(found==false){
		alert("用户不存在或密码错误!!!");
		window.location.href="Login.html";
	}
}
function addProduct(){
	const Arr = JSON.parse(localStorage.getItem('GoodsArr')) || [];
	const types = ['数码电子', '家用电器', '服饰鞋包', '图书教材', '家具家居', '运动户外', '美妆个护'];
	const typeContainer = document.getElementById('typeContainer');
	
	types.forEach(type => {
	    const radio = document.createElement('input');
	    radio.type = 'radio';
	    radio.name = 'productType';
	    radio.value = type;
	    radio.id = `type-${type}`;
	    radio.required = true;
	
	    const label = document.createElement('label');
	    label.htmlFor = `type-${type}`;
	    label.className = 'radio-item';
	    label.textContent = type;
	
	    typeContainer.appendChild(radio);
	    typeContainer.appendChild(label);
	});
	// 提交处理
	document.getElementById('submitBtn').addEventListener('click', function() {
	    // document.querySelectorAll('.error').forEach(el => el.style.display = 'none');
	    const type = document.querySelector('input[name="productType"]:checked');
	    const nameInput = document.getElementById('productName');
	    const priceInput = document.getElementById('productPrice');
	    // const imageUpload = document.getElementById('imageUpload');
		const fileInput = document.getElementById('imageUpload');
		if(!nameInput.value||!type.value||!priceInput.value||!imageUpload.value)
		{
			alert("请填写完整");
		}
			const file = fileInput.files[0];     
			if (!file) {
			   alert('请先选择图片');
			   return;
			}
	
			const reader = new FileReader();
			reader.onload = function(e) {
			   // 存储为Base64格式
				const imgData = {
					name: file.name,
					type: file.type,
					data: e.target.result.split(',')[1], // 去除data:image/png;base64,前缀
					timestamp: Date.now()
				};
				const newGoods = new Goods(
					nameInput.value.trim(),
					type.value,
					parseFloat(priceInput.value),
					JSON.stringify(imgData),
					1
				);
				Arr.push(newGoods);
				localStorage.setItem('GoodsArr', JSON.stringify(Arr));
				typeContainer.querySelector('input[name="productType"]:checked').checked = false;
				nameInput.value = '';
				priceInput.value = '';
				imageUpload.value = '';
				alert('商品发布成功！');
				console.log('当前商品数组：', Arr);
				window.location.href="ProductCenter.html";
			};
			reader.readAsDataURL(file);  
	});
}
function importAllGoodsHTML() {
	const GoodsArr = JSON.parse(localStorage.getItem('GoodsArr')) || [];
    let html = ''; // 商品容器
    // 遍历商品数组
    for (const goods of GoodsArr) {
        // 生成占位图片URL（当imageURL为空时）
		if(goods.key==0)
		{
			const image = "img/"+goods.imageURL;
			html += `
			    <div class="product-card">
			        <div class="product-img">
			            <img src="${image}" alt="${goods.name}" class="product-image">
			        </div>
			        <div class="product-info">
			            <h3 class="product-title">${goods.name}</h3>
			            <div class="product-price">¥${goods.price}</div>
			        </div>
			    </div>
			`;
		}
		else{
			const image = JSON.parse(goods.imageURL)||[];
			html += `
			    <div class="product-card">
			        <div class="product-img">
			            <img src="data:${image.type};base64,${image.data}">
			        </div>
			        <div class="product-info">
			            <h3 class="product-title">${goods.name}</h3>
			            <div class="product-price">¥${goods.price}</div>
			        </div>
			    </div>
			`;
		}
    }
    return html;
}
function importGoodsHTML(type)
{
	var count=0;
	let html = ''; // 商品容器
	const GoodsArr = JSON.parse(localStorage.getItem('GoodsArr')) || [];
	if(type=='全部')
	{
		for (const goods of GoodsArr) {
		   if(goods.key==0)
		   {
		   	const image = "img/"+goods.imageURL;
		   	html += `
		   	    <div class="product-card">
		   	        <div class="product-img">
		   	            <img src="${image}" alt="${goods.name}" class="product-image">
		   	        </div>
		   	        <div class="product-info">
		   	            <h3 class="product-title">${goods.name}</h3>
		   	            <div class="product-price">¥${goods.price}</div>
		   	        </div>
		   	    </div>
		   	`;
		   }
		   else{
		   	const image = JSON.parse(goods.imageURL)||[];
		   	html += `
		   	    <div class="product-card">
		   	        <div class="product-img">
		   	            <img src="data:${image.type};base64,${image.data}">
		   	        </div>
		   	        <div class="product-info">
		   	            <h3 class="product-title">${goods.name}</h3>
		   	            <div class="product-price">¥${goods.price}</div>
		   	        </div>
		   	    </div>
		   	`;
		   }
			count++;
		}
	}
	else{
		for(const goods of GoodsArr)
		{
			if(goods.type==type)
			{
				if(goods.key==0)
				{
					const image = "img/"+goods.imageURL;
					html += `
					    <div class="product-card">
					        <div class="product-img">
					            <img src="${image}" alt="${goods.name}" class="product-image">
					        </div>
					        <div class="product-info">
					            <h3 class="product-title">${goods.name}</h3>
					            <div class="product-price">¥${goods.price}</div>
					        </div>
					    </div>
					`;
				}
				else{
					const image = JSON.parse(goods.imageURL)||[];
					html += `
					    <div class="product-card">
					        <div class="product-img">
					            <img src="data:${image.type};base64,${image.data}">
					        </div>
					        <div class="product-info">
					            <h3 class="product-title">${goods.name}</h3>
					            <div class="product-price">¥${goods.price}</div>
					        </div>
					    </div>
					`;
				}
				count++;
			}
		}
	}
	if(count==0)
	{
		html += `
			<h3>没有找到这个宝贝❓</h3>
			<a href="addProduct.html" class="a">去发布</a>
		`;
	}
	document.getElementById("products").innerHTML=html;
}
function search(){
	var count=0;
	const content = document.getElementById("content");
	let html = ''; // 商品容器
	const GoodsArr = JSON.parse(localStorage.getItem('GoodsArr')) || [];
	for(const goods of GoodsArr){
		if(goods.name.toLowerCase().includes(content.value)||goods.name.toLowerCase().includes(content.value.toLowerCase()))
		{
			if(goods.key==0)
			{
				const image = "img/"+goods.imageURL;
				html += `
				    <div class="product-card">
				        <div class="product-img">
				            <img src="${image}" alt="${goods.name}" class="product-image">
				        </div>
				        <div class="product-info">
				            <h3 class="product-title">${goods.name}</h3>
				            <div class="product-price">¥${goods.price}</div>
				        </div>
				    </div>
				`;
			}
			else{
				const image = JSON.parse(goods.imageURL)||[];
				html += `
				    <div class="product-card">
				        <div class="product-img">
				            <img src="data:${image.type};base64,${image.data}">
				        </div>
				        <div class="product-info">
				            <h3 class="product-title">${goods.name}</h3>
				            <div class="product-price">¥${goods.price}</div>
				        </div>
				    </div>
				`;
			}
			count++;
		}
		
	}
	if(count==0)
	{
		html += `
			<h3>没有找到这个宝贝❓</h3>
			<a href="addProduct.html" class="a">去发布</a>
		`;
	}
	document.getElementById("products").innerHTML=html;
}
function showSpan(content){
	if(content=='changePwd')
	{
		document.getElementById("changePwd").style.display="block";
		document.getElementById("changeEmail").style.display="none";
	}
	if(content=='changeEmail')
	{
		document.getElementById("changePwd").style.display="none";
		document.getElementById("changeEmail").style.display="block";
	}
}
function changePwd(){
	var found = false;
	const username = document.getElementById("name");
	const oldPwd = document.getElementById("oldPwd");
	const newPwd = document.getElementById("newPwd");
	const confirmPwd = document.getElementById("confirmPwd");
	var users = JSON.parse(localStorage.getItem('user')) || [];
	console.log(users);
	for (let user of users){
		if(user[0]==username.value)
		{
			if(user[1]==oldPwd.value)
			{
				found = true;
				if(newPwd.value==confirmPwd.value)
				{
					
					user[1]=newPwd.value;
					alert("修改成功!!!");
					username.value=oldPwd.value=newPwd.value=confirmPwd.value='';
				}
				else
					alert("两次密码不一致!!!");
			}
			else
				alert("密码错误!!!")
		}
	}
	if(found==false)
		alert("查无此人!!!")
	else
	{
		localStorage.setItem('user',JSON.stringify(users));
		username.value=oldPwd.value=newPwd.value=confirmPwd.value='';
	}
		
}
function changeEmail()
{
	const Email = document.getElementById("Email");
	var currentuser = JSON.parse(localStorage.getItem('currentuser')) || [];
	var users = JSON.parse(localStorage.getItem('user')) || [];
	const name = currentuser[0];
	for (let user of users){
		if(user[0]==name)
		{
			user[2]=Email.value;
			alert("修改成功!!!");
			Email.value='';
		}
	}
	localStorage.setItem('user',JSON.stringify(users));
	Email.value='';
}
function logout(){
	if(confirm("是否要退出登录？"))
	{
		console.log('退出登录');
		localStorage.removeItem('currentuser');
		location.href="Login.html";
	}
}
