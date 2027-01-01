function calculate(){
	let type=document.getElementsByName("type");//array
	let size=document.getElementsByName("size");//array
	let light=document.getElementsByName("light");//array
	let season=document.getElementsByName("season");//array
	let amount=document.getElementById("amount").value;
	let day=[2,4,3];
	let days=1;
	let total=1;
	let allPlants=0;
	for(let i=0; i<type.length;i++){
		if(type[i].checked){
			total*=Number(type[i].value);
			break;
		}
	}
	for(let i=0; i<size.length;i++){
		if(size[i].checked){
			total*=Number(size[i].value);
			break;
		}
	}
	for(let i=0; i<light.length;i++){
		if(light[i].checked){
			total*=Number(light[i].value);
			break;
		}
	}
	for(let i=0; i<season.length;i++){
		if(season[i].checked){
			total*=Number(season[i].value);
			break;
		}
	}
	allPlants=amount*total;
	document.getElementById("box").style.backgroundColor="#bac8bb";
	document.getElementById("box").style.border="4px double rgb(193,114,79)";
	// document.getElementById("box").style.margin="300px";
	document.getElementById("box").style.marginTop="50px";
	document.getElementById("box").style.borderRadius="10px";
	document.getElementById("waterForEachPlant").innerHTML=`الماء للنبتة الواحدة :  ${Math.round(total)}مل`;
	document.getElementById("waterForAllPlants").innerHTML=`اجمالي الماء لكل النباتات :  ${Math.round(allPlants)}مل`;
	document.getElementById("waterForEachPlant").style.fontSize="30px";
	document.getElementById("waterForEachPlant").style.padding="10px";
	document.getElementById("waterForAllPlants").style.fontSize="30px";
	document.getElementById("waterForAllPlants").style.padding="10px";
	document.getElementById("waterForAllPlants").style.textAlign="center";
	document.getElementById("waterForEachPlant").style.textAlign="center";
}