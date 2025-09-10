export function checkSubmit(data, toast) {
    for (let i = 0; i < data.length; i++) {
      const item = data[i]
      if (item.username == "" || item.username == undefined) {
        toast.current.show({ severity: "warn", summary: "โปรดกรอกข้อมูลให้ครบถ้วน", detail: `กรุณากรอก ${item.detail}` })
        return false
      }
    }
    return true
  }
  