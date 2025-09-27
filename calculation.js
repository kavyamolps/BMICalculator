function resetBtn()
{
    weight1.value="";
    height1.value="";
    age1.value="";
    document.querySelectorAll('input[name="gender"]').forEach(el => {el.checked = false;});
    main6.innerHTML=`
    `

}
function bmicalculation()
{
    weightval=weight1.value;
    heightval=height1.value;
    if(weight1.value==='' || height1.value==='')
    {
        alert("Please enter the required fields.")
    }
    else{
    w=weightval
    h=heightval/100
    finalresult=(w/(h*h)).toFixed(2);
    if(finalresult<18.5)
    {
        main6.innerHTML=`
            <div class="w-[80%] mx-auto bg-white my-10 h-auto">
                <h1 class="text-center text-4xl text-bold pt-4 text-blue-500">Your BMI IS </h1>
                <h1  class="text-center text-2xl ">${finalresult} kg/m<sup>2</sup></h1>
                <h1 class="text-center text-sky-500 text-extrabold">Underweight</h1>
                <img src="./underweight.png" class="mx-auto w-100">
                <div class="mx-auto w-[70%] text-justify">
                    <h1>Nutrition:</h1>
                    <ul style="list-style-type: circle;" class="ps-6">
                        <li>Increase calorie intake with nutrient-dense foods (not junk food).
                        <ul style="list-style-type: square;" class="ps-6">
                            <li>Whole grains, oats, brown rice, quinoa.</li>
                            <li>Healthy fats like nuts, seeds, avocados, olive oil.</li>
                            <li>Protein-rich foods: eggs, fish, chicken, beans, lentils, dairy.</li>
                        </ul>
                        </li>
                    </ul>
                </div>
                <div class="mx-auto w-[70%] text-justify">
                    <h1>Exercise:</h1>
                    <ul style="list-style-type: circle;" class="ps-6">
                        <li>Focus on strength training (weight lifting, resistance bands, bodyweight exercises) to build muscle mass.</li>
                        <li>Avoid excessive cardio that burns too many calories.</li>
                        <li>Yoga and Pilates can help improve appetite and digestion.</li>
                    </ul>
                </div>
                <br>
                
            </div>
        `
    }
    else if(finalresult>=18.5&&finalresult<=24.9)
    {
        main6.innerHTML=`
            <div class="w-[80%] mx-auto bg-white my-10 h-auto">
                <h1 class="text-center text-4xl text-bold pt-4 text-blue-500">Your BMI IS </h1>
                <h1  class="text-center text-2xl ">${finalresult} kg/m<sup>2</sup></h1>
                <h1 class="text-center text-lime-500 text-extrabold">Normal weight</h1>
                <img src="./normalweight.png" class="mx-auto w-100">
                <div class="mx-auto w-[70%] text-justify">
                    <h1 class="text-2xl">Maintain a balanced diet and regular physical activity to sustain overall health.</h1>
                    
                <br>
            </div>
        `
    }
    else if(finalresult>=25&&finalresult<29.9)
    {
        main6.innerHTML=`
            <div class="w-[80%] mx-auto bg-white my-10 h-auto">
                <h1 class="text-center text-4xl text-bold pt-4 text-blue-500">Your BMI IS </h1>
                <h1  class="text-center text-2xl ">${finalresult} kg/m<sup>2</sup></h1>
                <h1 class="text-center text-orange-500 text-extrabold">Overweight</h1>
                <img src="./overweight.png" class="mx-auto w-100">
                <div class="mx-auto w-[70%] text-justify">
                    <h1>Nutrition:</h1>
                    <ul style="list-style-type: circle;" class="ps-6">
                        <li>Eat whole, nutrient-dense foods: vegetables, fruits, lean protein, whole grains, and healthy fats.</li>
                        <li>Control portions & avoid empty calories: reduce sugary drinks, fried foods, and processed snacks.</li>
                        <li>Include protein & fiber in meals: helps keep you full and reduces overeating.</li>
                    </ul>
                </div>
                <div class="mx-auto w-[70%] text-justify">
                    <h1>Exercise:</h1>
                    <ul style="list-style-type: circle;" class="ps-6">
                        <li>Cardio 3–5 times/week: brisk walking, cycling, or swimming to burn calories.</li>
                        <li>Strength training 2–3 times/week: bodyweight exercises or weights to build muscle and boost metabolism.</li>
                        <li>Increase daily movement: take stairs, walk more, and stretch regularly for flexibility.</li>
                    </ul>
                </div>
                <br>
            </div>
        `
    }
    else if(finalresult>=30)
    {
        main6.innerHTML=`
            <div class="w-[80%] mx-auto bg-white my-10 h-auto">
                <h1 class="text-center text-4xl text-bold pt-4 text-blue-500">Your BMI IS </h1>
                <h1  class="text-center text-2xl text-">${finalresult} kg/m<sup>2</sup></h1>
                <h1 class="text-center text-red-500 text-extrabold">Obese</h1>
                <img src="./obese.png" class="mx-auto w-100">
                <div class="mx-auto w-[70%] text-justify">
                    <h1>Nutrition:</h1>
                    <ul style="list-style-type: circle;" class="ps-6">
                        <li>Focus on low-calorie, nutrient-rich foods: vegetables, fruits, lean protein, whole grains, and healthy fats.</li>
                        <li>Limit processed foods and sugary drinks: avoid fast food, soda, sweets, and fried snacks.</li>
                        <li>Eat smaller, frequent meals with protein and fiber: helps control hunger and reduces overeating.</li>
                    </ul>
                </div>
                <div class="mx-auto w-[70%] text-justify">
                    <h1>Exercise:</h1>
                    <ul style="list-style-type: circle;" class="ps-6">
                        <li>Low-impact cardio 3–5 times/week: brisk walking, swimming, or stationary cycling to burn calories without stressing joints.</li>
                        <li>Strength training 2–3 times/week: bodyweight exercises, resistance bands, or light weights to build muscle and improve metabolism.</li>
                        <li>Move more throughout the day: take short walking breaks, stretch, and avoid long periods of sitting.</li>
                    </ul>
                </div>
                <br>
            </div>
        `
    }
}
}
