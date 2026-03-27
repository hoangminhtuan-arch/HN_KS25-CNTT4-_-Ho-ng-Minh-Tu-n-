const nhanVien = JSON.parse(localStorage.getItem("#tableBody")) || [
        {
          id: 1,
          name: "Nguyễn Văn An",
          date: "12/05/1990",
          email: "an.nguyen@company.vn",
          address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội",
        },
        {
          id: 2,
          name: "Trần Thị Bích",
          date: "23/08/1995",
          email: "bich.tran@company.vn",
          address: "45 Nguyễn Huệ, Quận 1, TP. HCM",
        },
        {
          id: 3,
          name: "Lê Minh Cường",
          date: "03/11/1988",
          email: "cuong.le@company.vn",
          address: "78 Trần Phú, Hải Châu, Đà Nẵng",
        },
        {
          id: 4,
          name: "Phạm Thị Dung",
          date: "17/02/1993",
          email: "dung.pham@company.vn",
          address: "23 Lê Lợi, Vũng Tàu",
        },
                {
          id: 5,
          name: "Hoàng Văn Em",
          date: "09/07/1997",
          email: "em.hoang@company.vn",
          address: "56 Điện Biên Phủ, Bình Thạnh, TP. HCM",
        },
                {
          id: 6,
          name: "Vũ Thị Phương",
          date: "30/12/1991",
          email: "phuong.vu@company.vn",
          address: "9 Pasteur, Quận 3, TP. HCM",
        },
                {
          id: 7,
          name: "Đặng Quang Huy",
          date: "14/04/1999",
          email: "huy.dang@company.vn",
          address: "34 Lê Văn Lương, Thanh Xuân, Hà Nội",
        },
    ];
    
    let editId = null;
const tableBody = document.querySelector("#tableBody");
const inputName = document.getElementById("inputName");
const inputDob = document.getElementById("inputDob");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");
const btnReset = document.getElementById("btnReset");
const btnSubmit = document.getElementById("btnSubmit");
const formTitle = document.getElementById("formTitle");
const emptyState = document.getElementById("emptyState");
//
const renderUser = () => {
  let html = "";

  if (nhanVien.length === 0) {
    emptyState.style.display = "block";
    tableBody.innerHTML = "";
    return;
  } else {
    emptyState.style.display = "none";
  }

  for (let i = 0; i < nhanVien.length; i++) {
    let element = nhanVien[i];

    html += `       
      <tr>
        <td>${element.id}</td>
        <td>${element.name}</td>
        <td>${element.date}</td>
        <td>${element.email}</td>
        <td>${element.address}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-sm btn-edit" onclick="editUser(${element.id})">✏ Sửa</button>
            <button class="btn btn-sm btn-edit" onclick="deleteUser(${element.id})">✕ Xóa</button>
          </div>
        </td>
      </tr>
    `;
  }

  tableBody.innerHTML = html;

  localStorage.setItem("staffs", JSON.stringify(nhanVien));
}

renderUser();

const validate = (name, date, email) => {
  if (name === "") {
    alert("Không được để trống họ tên");
    return false;
  }

  if (date === "") {
    alert("Không được để trống ngày sinh");
    return false;
  }

  if (email === "") {
    alert("Không được để trống email");
    return false;
  }

  if (!email.includes("@")) {
    alert("Email không hợp lệ");
    return false;
  }

  return true;
}

const resetForm = () => {
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";

  editId = null;

  formTitle.innerText = "Thêm nhân viên mới";
  btnSubmit.innerText = "Thêm nhân viên";
}

btnReset.onclick = function () {
  resetForm();
};

btnSubmit.onclick = function () {
  let name = inputName.value.trim();
  let date = inputDob.value;
  let email = inputEmail.value.trim();
  let address = inputAddress.value.trim();

  if (!validate(name, date, email)) return;

  if (editId !== null) {
    for (let i = 0; i < nhanVien.length; i++) {
      if (nhanVien[i].id === editId) {
        for (let j = 0; j < nhanVien.length; j++) {
          if (
            nhanVien[j].email === email &&
            nhanVien[j].id !== editId
          ) {
            alert("Email đã tồn tại!");
            return;
          }
        }

        nhanVien[i].name = name;
        nhanVien[i].date = date;
        nhanVien[i].email = email;
        nhanVien[i].address = address;
      }
    }

    alert("Cập nhật nhân viên thành công!");
  } else {
    let id = nhanVien.length + 1;

    nhanVien.push({
      id: id,
      name: name,
      date: date,
      email: email,
      address: address,
    });

    alert("Thêm nhân viên thành công!");
  }

  renderUser();
  resetForm();
};

function editUser(id) {
  for (let i = 0; i < nhanVien.length; i++) {
    if (nhanVien[i].id === id) {
      inputName.value = nhanVien[i].name;
      inputDob.value = nhanVien[i].date;
      inputEmail.value = nhanVien[i].email;
      inputAddress.value = nhanVien[i].address;

      editId = id;

      formTitle.innerText = "Cập nhật nhân viên";
      btnSubmit.innerText = "Lưu thay đổi";
    }
  }
}

const deleteUser = (id) => {
  let emp;

  for (let i = 0; i < nhanVien.length; i++) {
    if (nhanVien[i].id === id) {
      emp = nhanVien[i];
    }
  }

  let newArr = [];

  for (let i = 0; i < nhanVien.length; i++) {
    if (nhanVien[i].id !== id) {
      newArr.push(nhanVien[i]);
    }
  }

  nhanVien.length = 0;
  for (let i = 0; i < newArr.length; i++) {
    nhanVien.push(newArr[i]);
  }

  alert("Xóa nhân viên thành công!");

  renderUser();
}
