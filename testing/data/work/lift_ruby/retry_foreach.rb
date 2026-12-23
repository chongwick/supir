v1 = 0
begin
    v1 += 1
    v5 = StandardError.new("again")
    raise(v5)
rescue StandardError
    v10 = [1, 2]
    for v12 in v10
        while true
            v16 = (v1 < 3)
            if v16
                rty_7 = true
                break
            end
            break
        end
        break if rty_7
        puts(v12)
    end
    if rty_7
        rty_7 = false
        retry
    end
end
puts(v1)
