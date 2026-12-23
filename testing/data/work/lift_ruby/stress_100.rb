v1 = "b"
v23 = ("none" || v1)
sw_2 = case v23
when "a" then 0
else 1
end
while true
    if sw_2 <= 0
        v32 = (0 + 3)
        puts(v32)
        if v23
            raise("a")
        end
        puts("b")
        break
    end
    if sw_2 <= 1
        puts("none")
    end
    break
end
