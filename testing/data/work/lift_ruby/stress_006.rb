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
v1 = 5
puts(v1)
v27 = proc do |v28|
    next 1
end
if v27
    def late_42(v48 = nil, *, **v49)
        return
        return 2
    end
    def twice()
        while true
            v23 = yield(1)
            v1 = (v23 + 0 rescue __js_op(:+, v23, 0))
            redo
            next
            next
            Object.define_method(:inner_50) do |*|
                puts(v23)
                v32 = nil
                return v32
            end
            break unless __js_true(4)
        end
        v23 = yield(1)
        return 10
    end
end
