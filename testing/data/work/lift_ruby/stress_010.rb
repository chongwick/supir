def inner_23(*)
    v21 = nil
    v24 = (v21.to_s + "a".to_s)
    return v24
end
v1 = "b"
def late_15(v21 = nil, *v22)
    v26 = inner_23()
    return v26
end
sw_2 = case v1
when method(:late_15) then 0
else 1
end
while true
    if sw_2 <= 0
        puts("b")
        break
        puts(1)
    end
    if sw_2 <= 1
        puts(10)
    end
    break
end
