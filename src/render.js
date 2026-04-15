const input = document.getElementById("input");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

btn1.onclick = function () {
  if (input.value) {
    try {
      myAPI.saveFile(input.value);
      alert("保存成功");
    } catch (error) {
      alert(error.message);
    }
  } else {
    alert("请输入数据");
  }
};

btn2.onclick = async function () {
  const res = await myAPI.readFile();
  alert(res);
};
