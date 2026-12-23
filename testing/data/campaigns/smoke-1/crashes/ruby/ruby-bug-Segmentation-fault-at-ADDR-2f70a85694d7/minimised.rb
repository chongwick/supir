def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
while (0 < 8000)
    v43 = 500.times() do
        v34 = Object.new()
        v40 = 12.times() do |v37|
            v38 = "@i#{v37}"
            v39 = v34.instance_variable_set(v38, nil)
        end
        v31 = Ractor.new() do
        end
        v42 = v31.send(v34, move: true)
    end
    v43 = (v43 + 1 rescue __num(v43) + 1)
end
