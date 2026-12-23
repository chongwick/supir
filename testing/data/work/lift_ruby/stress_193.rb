v1 = "b"
v17 = ->(*) do
    v24 = (-9223372036854775808)
    return v24
end
v24 = 1
Object.define_method(:f_16) do |*|
    v15 = ""
    return v24
end
sw_2 = case v24
when "b" then 0
when method(:f_16) then 1
else 2
end
while true
    if sw_2 <= 0
        v15 = 0
        puts(v15)
    end
    if sw_2 <= 1
        puts(v15)
        v23 = nil
        puts(v23)
        break
    end
    if sw_2 <= 2
        puts(v1)
    end
    break
end
