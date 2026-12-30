def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v11 = nil
puts(v11)
v12 = nil
if __js_true(v12)
    def gen_1(*)
        v23 = (!!__js_true(0) ^ !!__js_true(2))
        if v23
        else
        end
        v3 = nil
        v5 = nil
        v8 = nil
    end
    while true
        break
        v9 = gen_1()
        for v11 in __values(v9)
            brk_19 = true
            break
        end
        if brk_19
            brk_19 = false
            break
        end
        v16 = (0 < 6)
        v21 = (0 < v16 rescue __js_op(:<, 0, v16))
        break unless v21
        return
        v18 = 0
        v18 = (v18 - 1 rescue __num(v18) - 1)
        break
    end
end
