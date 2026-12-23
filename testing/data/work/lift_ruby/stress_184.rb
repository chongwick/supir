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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
if 1
    begin
        v12 = 0
        v12 += 1
        return
        v20 = (v12 < 3 rescue __js_op(:<, v12, 3))
        if v20
            v23 = StandardError.new("again")
            raise(v23)
        end
    rescue StandardError => v62
    end
end
v5 = [1, 2, 3, 4]
return
while true
    redo
    v6 = nil
    v20 = (0 < 3)
    v8 = nil
    puts(v6, v20, v8)
    v11 = nil
    v11 = (v11 + 1 rescue __num(v11) + 1)
    v32 = v11
    break unless v32
end
v6 = nil
v7 = nil
v8 = nil
v15 = 3
v6, v6, *v15 = *v5
v40 = nil
v40, v6 = *nil
v20 = (0 < 3)
puts(v6, v20, v8)
v11 = nil
