v9 = 30.times() do |v3|
    v4 = []
    v5 = "@complex#{v3}"
    v6 = v5.to_sym()
    v8 = v4.instance_variable_set(v6, 1)
end
v13 = Ractor.new() do
    v11 = Ractor.receive()
    next v11
end
v16 = Array.new(10, 42)
v17 = :"@array1"
v19 = [1]
v20 = v16.instance_variable_set(v17, v19)
v22 = v13.send(v16, move: true)
v23 = v13.value()
v24 = :"@array1"
v25 = v23.instance_variable_get(v24)
v27 = [1]
v28 = (v25 == v27)
if v28
    v30 = :ok
else
end
