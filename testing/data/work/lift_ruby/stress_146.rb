SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def area(w:, h: 2)
    v44 = w
    v46 = h
    v6 = nil
    v47 = (v6 % "")
    return v47
end
def fact_1(v3 = nil, *)
    v5 = (v3 <= 1 rescue __php_op(:<=, v3, 1))
    if v5
        v6 = 1
        while true
            v51 = area(w: 3, h: Float::INFINITY)
            puts(v51)
            v52 = nil
            v25 = (2 < v52 rescue __js_op(:<, 2, v52))
            break unless v25
            v22 = ""
            v22 = (v22 - 1 rescue __num(v22) - 1)
            v27 = 0
            while true
                nxt_23 = true
                break
                nxt_23 = true
                break
                redo
                break unless __js_true(4)
                if __php_true(v3)
                    nxt_23 = true
                    break
                    brk_23 = true
                    break
                else
                    v20 = __foreign("strlen", "builtin")
                    if __js_true(v20)
                        brk_23 = true
                        break
                    end
                end
                v27 -= 1
            end
            if brk_23
                brk_23 = false
                break
            end
            if nxt_23
                nxt_23 = false
                next
            end
            v41 = v22
            v22 = (v22 + 1 rescue __num(v22) + 1)
            return
        end
    else
        v51 = area(w: 3, h: Float::INFINITY)
        puts(v51)
        v52 = nil
        v11 = (v3 - v52 rescue __php_op(:-, v3, v52))
        v12 = fact_1(Float::INFINITY)
        v6 = __ushr(v11, v12)
    end
    v6 = nil
    return v6
end
v6 = 1
v16 = fact_1(v6)
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
