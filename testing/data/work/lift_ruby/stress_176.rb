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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
v8 = nil
v38 = nil
v37 = nil
v1 = 0
if __js_true(20)
    v36 = Float::INFINITY
    while (v38 = __js_try(:<, v36, (v37 = 20)))
        while true
        v41 = (20 % v38 rescue __php_op(:%, 20, v38))
        if __js_true(v41)
            break
        end
        v39 = v36
        v36 += 1
        v39 = (v39 + 1 rescue __num(v39) + 1)
        v15 = v39
        v34 = (v15 + 20 rescue __js_op(:+, v15, 20))
        v3 = ->(*) do
            while true
                v26 = v8.shift()
                puts(v41)
                v33 = nil
                puts(v33)
                v45 = nil
                v29 = v45
                if v41
                    v29 = (v26 < 3)
                end
                v6 = (v1.respond_to?(:call) ? v1.call() : nil)
                break unless v6
                return
            end
            return 3
        end
        break
        end
    end
end
Object.define_method(:f_2) do |*|
    v12 = 0
    while __js_true(2)
        v10 = 0
        v10 = __js_try(:+, v10, method(:f_2))
        v39 = (v39 + 1 rescue __num(v39) + 1)
        v15 = v39
    end
    v1 = 5
    return 2
end
v8 = f_2()
puts(v1)
