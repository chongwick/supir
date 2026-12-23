v1 = "b"
sw_2 = case v1
when "a" then 0
when "b" then 1
else 2
end
while true
    if sw_2 <= 0
        puts("a")
    end
    if sw_2 <= 1
        puts("b")
        break
    end
    if sw_2 <= 2
        puts("none")
    end
    break
end
