def twice()
    v25 = nil
    v3 = "hello #{v25} x#{[]}"
    v20 = yield(v3)
    return []
end
return
puts(2)
v31 = nil
v10 = nil
v12 = (v31 == v10)
if v12
    v24 = proc do |&v25|
        v28 = twice(&0)
        v26 = (v28 * [])
        next v26
    end
end
v9 = proc do |&v10|
    v25 = nil
    v3 = "hello #{v25} x#{[]}"
    v20 = v3
    v22 = v20
    v36 = (v22...[])
    puts(v36)
    v37 = nil
    v5 = (v37 + v10)
end
v1 = "world"
puts(method(:twice))
