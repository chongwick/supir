class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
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
def __coalesce(left, right)
    left.nil? ? right : left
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v94 = nil
v6 = nil
v122 = nil
v124 = (v122 + 2 rescue __php_op(:+, v122, 2))
if v124
end
while true
    return
    break unless 3
    begin
        v65 = 0
        v65 += 1
    rescue StandardError => v79
        retry
    end
    if 3
        v52 = 0
        puts(0, v52)
        v116 = nil
        if __js_true(v116)
            next
        end
        redo
    end
    v66 = 0
    v66 -= 1
end
v1 = 0
while __js_try(:<, (v6 = 0), v79)
    v11 = (v6 == 2)
    if v11
        while __js_true(4)
            v31 = 0
            v31 = (v31 + 1 rescue __num(v31) + 1)
            v36 = Float::NAN
            v50 = v31
            v31 = (v31 + 1 rescue __num(v31) + 1)
        end
        next
    else
        v16 = (v1 > 3 rescue __js_op(:>, v1, 3))
        if v16
            break
        end
        while true
            while true
                return
                v39 = __coalesce(4, 4)
                break unless __php_true(v39)
                v41 = (v36 == 2)
                if v41
                    nxt_89 = true
                    break
                else
                    v56 = proc do |v57|
                        if v94
                            v99 = (0 < 6)
                            next v99
                        end
                        v69 = (0 <=> 3)
                        v52 = (v69 + "")
                    end
                    v129 = v56.each() do |v122|
                        v117 = 0
                        v117 = (v117 + v122)
                    end
                    v100 = v129
                    v129 = (v129 + 1 rescue __num(v129) + 1)
                    v46 = (0 > v100 rescue __js_op(:>, 0, v100))
                    if v46
                        brk_89 = true
                        break
                    end
                end
                v117 = 0
                v117 = (v117 + 1 rescue __num(v117) + 1)
            end
            if brk_89
                brk_89 = false
                break
            end
            if nxt_89
                nxt_89 = false
                next
            end
            v91 = (0 < 10)
            break unless v91
            v87 = 0
            v87 = (v87.nil? ? v6 : v87)
            v104 = __js_try(:<=, (-Float::INFINITY), 4)
            v93 = v104
            v88 = 0
            v94 = v88
            v88 = (v88 + 1 rescue __num(v88) + 1)
        end
    end
    v6 = (v6 + 1 rescue __num(v6) + 1)
end
while v50
    v1 = (v1 - 1 rescue __num(v1) - 1)
    v73 = (0 < 3)
    if v73
        v76 = StandardError.new((-Float::INFINITY))
        raise(__thrown(v76))
    end
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
puts(v1, v52)
