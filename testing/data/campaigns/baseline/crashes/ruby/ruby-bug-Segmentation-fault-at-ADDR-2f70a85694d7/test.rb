v4 = Ractor.new() do
    v2 = Ractor.receive()
    next v2
end
v7 = Array.new(10, 42)
v16 = 0.upto(300) do |v11|
    v12 = "@array#{v11}"
    v13 = v12.to_sym()
    v14 = [v11]
    v15 = v7.instance_variable_set(v13, v14)
end
v18 = v4.send(v7, move: true)
v19 = v4.value()
v20 = :"@array1"
v21 = v19.instance_variable_get(v20)
v23 = [1]
v24 = (v21 == v23)
if v24
    v26 = :ok
else
end
